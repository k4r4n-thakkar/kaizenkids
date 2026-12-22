import { sql } from "@/lib/db";
import { buildLadder, currentTopicId } from "@/lib/ladder";
import { learnerFor } from "@/lib/learners";
import { progressRows } from "@/lib/unlock";
import { json, requireViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type SkillRow = { topic: string; skill: string; correct: number; attempts: number };
type SessionRow = {
  id: string;
  topic: string;
  level: string;
  quiz_score: number | null;
  quiz_total: number | null;
  outcome: string | null;
  finished_at: string | null;
};

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  const { id } = await context.params;
  const learner = await learnerFor(viewer, id);
  if (!learner) return json({ error: "Learner not found." }, 404);

  const rows = await progressRows(learner.id);
  const ladder = buildLadder(rows);
  const skills = await sql<SkillRow>(
    "select topic, skill, correct, attempts from skill_scores where learner_id = $1 order by topic, skill",
    [learner.id],
  );
  const sessions = await sql<SessionRow>(
    "select id, topic, level, quiz_score, quiz_total, outcome, finished_at from learning_sessions where learner_id = $1 order by started_at desc limit 12",
    [learner.id],
  );

  return json({
    learner,
    ladder,
    currentTopicId: currentTopicId(ladder),
    skills,
    sessions,
    stars: rows.reduce((sum, row) => sum + row.stars, 0),
  });
}
