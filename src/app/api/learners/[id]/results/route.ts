import { getPack, questionsForTopic, skillLabel } from "@/lib/ladder";
import { sql } from "@/lib/db";
import { isUuid, learnerFor } from "@/lib/learners";
import { json, requireViewer } from "@/lib/viewer";
import type { Level } from "@/lib/curriculum";

export const dynamic = "force-dynamic";

const LEVELS = new Set(["sprout", "grower", "explorer"]);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  const { id } = await context.params;
  const learner = await learnerFor(viewer, id);
  if (!learner) return json({ error: "Learner not found." }, 404);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The questionnaire is missing." }, 400);
  }
  const data = body as { sessionId?: unknown; level?: unknown; challenge?: unknown; answers?: unknown };
  if (typeof data.sessionId !== "string" || !isUuid(data.sessionId)) {
    return json({ error: "This lesson session was not found." }, 400);
  }
  if (typeof data.level !== "string" || !LEVELS.has(data.level)) {
    return json({ error: "That learning level is not available." }, 400);
  }
  const level = data.level as Level;
  const challenge = data.challenge === true;
  if (!Array.isArray(data.answers)) return json({ error: "Answers are missing." }, 400);

  const sessions = await sql<{ id: string; topic: string; finished_at: string | null }>(
    "select id, topic, finished_at from learning_sessions where id = $1 and learner_id = $2",
    [data.sessionId, learner.id],
  );
  if (!sessions[0]) return json({ error: "This lesson session was not found." }, 404);
  if (sessions[0].finished_at) return json({ error: "This questionnaire was already saved." }, 409);

  const topicId = sessions[0].topic;
  const pack = getPack(topicId);
  if (!pack) return json({ error: "That topic is not on the path." }, 400);
  const expected = questionsForTopic(topicId, level, challenge);
  if (data.answers.length !== expected.length) {
    return json({ error: "Please answer every question." }, 400);
  }

  const graded: { questionId: string; correct: boolean; skill: string; explain: string }[] = [];
  const seen = new Set<string>();
  for (const item of data.answers) {
    const row = item as { questionId?: unknown; choiceId?: unknown };
    if (typeof row.questionId !== "string" || typeof row.choiceId !== "string") {
      return json({ error: "An answer looks incomplete." }, 400);
    }
    if (seen.has(row.questionId)) return json({ error: "Each question can be answered once." }, 400);
    seen.add(row.questionId);
    const question = expected.find((entry) => entry.id === row.questionId);
    if (!question) return json({ error: "That question is not on this questionnaire." }, 400);
    if (!question.choices.some((choice) => choice.id === row.choiceId)) {
      return json({ error: "That choice is not on the question." }, 400);
    }
    graded.push({
      questionId: question.id,
      correct: question.answerId === row.choiceId,
      skill: question.skill,
      explain: question.explain,
    });
  }

  const score = graded.filter((item) => item.correct).length;
  const total = graded.length;
  const percent = Math.round((score / total) * 100);
  const outcome = percent >= 85 ? "challenge-ready" : percent >= 60 ? "growing" : "reteach";

  for (const item of graded) {
    await sql(
      "insert into answer_log (id, learner_id, session_id, kind, skill, correct) values ($1, $2, $3, $4, $5, $6)",
      [crypto.randomUUID(), learner.id, data.sessionId, challenge ? "challenge" : "quiz", item.skill, item.correct],
    );
    await sql(
      `insert into skill_scores (learner_id, topic, skill, correct, attempts)
       values ($1, $2, $3, $4, 1)
       on conflict (learner_id, topic, skill) do update
         set correct = skill_scores.correct + excluded.correct,
             attempts = skill_scores.attempts + 1`,
      [learner.id, topicId, item.skill, item.correct ? 1 : 0],
    );
  }

  const starsEarned = 1 + (percent >= 70 ? 1 : 0) + (percent >= 90 ? 1 : 0);
  let nextLevel: Level = level;
  if (percent >= 90 && level === "sprout") nextLevel = "grower";
  else if (percent >= 90 && level === "grower") nextLevel = "explorer";
  else if (percent < 50 && level === "explorer") nextLevel = "grower";
  else if (percent < 50 && level === "grower") nextLevel = "sprout";

  await sql(
    `update learning_sessions
        set quiz_score = $1, quiz_total = $2, outcome = $3, finished_at = now(), level = $4
      where id = $5 and learner_id = $6`,
    [score, total, outcome, level, data.sessionId, learner.id],
  );

  await sql(
    `insert into topic_progress (learner_id, topic, level, placement_score, stars, mastery, sessions_completed, last_session_at)
     values ($1, $2, $3, null, $4, $5, 1, now())
     on conflict (learner_id, topic) do update
       set level = $3,
           stars = topic_progress.stars + $4,
           mastery = $5,
           sessions_completed = topic_progress.sessions_completed + 1,
           last_session_at = now()`,
    [learner.id, topicId, nextLevel, starsEarned, percent],
  );

  const weak = [...new Set(graded.filter((item) => !item.correct).map((item) => item.skill))].map((skill) => ({
    skill,
    label: skillLabel(skill),
  }));

  const unlockedNext = percent >= 80;

  return json({
    score,
    total,
    percent,
    outcome,
    starsEarned,
    nextLevel,
    weak,
    topic: topicId,
    topicTitle: pack.title,
    openedNext: unlockedNext,
    graded,
  });
}
