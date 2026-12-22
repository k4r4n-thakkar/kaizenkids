import { getPack, scorePlacement, topicLevelFromScore } from "@/lib/ladder";
import { sql } from "@/lib/db";
import { learnerFor } from "@/lib/learners";
import { assertTopicOpen } from "@/lib/unlock";
import { json, requireViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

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
    return json({ error: "Answers are missing." }, 400);
  }
  const data = body as { answers?: unknown; topic?: unknown };
  const topicId = typeof data.topic === "string" ? data.topic : "";
  const pack = getPack(topicId);
  if (!pack) return json({ error: "That topic is not on the path." }, 400);
  const locked = await assertTopicOpen(learner.id, topicId);
  if (locked) return json({ error: locked }, 403);

  const answers = data.answers;
  if (!Array.isArray(answers) || answers.length !== pack.placement.length) {
    return json({ error: "Please answer every check question." }, 400);
  }

  const parsed: { questionId: string; choiceId: string }[] = [];
  const seen = new Set<string>();
  for (const item of answers) {
    const row = item as { questionId?: unknown; choiceId?: unknown };
    if (typeof row.questionId !== "string" || typeof row.choiceId !== "string") {
      return json({ error: "An answer looks incomplete." }, 400);
    }
    const question = pack.placement.find((entry) => entry.id === row.questionId);
    if (!question || !question.choices.some((choice) => choice.id === row.choiceId)) {
      return json({ error: "That question is not part of the check." }, 400);
    }
    if (seen.has(row.questionId)) return json({ error: "Each question can be answered once." }, 400);
    seen.add(row.questionId);
    parsed.push({ questionId: row.questionId, choiceId: row.choiceId });
  }

  const score = scorePlacement(topicId, parsed);
  const maxScore = pack.placement.reduce((sum, question) => sum + question.difficulty, 0);
  const level = topicLevelFromScore(topicId, score, learner.grade, maxScore);

  for (const answer of parsed) {
    const question = pack.placement.find((entry) => entry.id === answer.questionId);
    if (!question) continue;
    await sql(
      "insert into answer_log (id, learner_id, session_id, kind, skill, correct) values ($1, $2, null, $3, $4, $5)",
      [crypto.randomUUID(), learner.id, "placement", question.skill, question.answerId === answer.choiceId],
    );
  }

  await sql(
    `insert into topic_progress (learner_id, topic, level, placement_score, stars, mastery, sessions_completed)
     values ($1, $2, $3, $4, 0, 0, 0)
     on conflict (learner_id, topic) do update
       set level = excluded.level,
           placement_score = excluded.placement_score`,
    [learner.id, topicId, level, score],
  );

  return json({ score, level, maxScore, topic: topicId });
}
