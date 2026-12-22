import { TOPIC } from "@/lib/curriculum";
import { sql } from "@/lib/db";
import { learnerFor } from "@/lib/learners";
import { json, requireViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type ProgressRow = {
  level: string;
  placement_score: number | null;
  stars: number;
  mastery: number;
  sessions_completed: number;
  last_session_at: string | null;
};

type SkillRow = {
  skill: string;
  correct: number;
  attempts: number;
};

type SessionRow = {
  id: string;
  level: string;
  quiz_score: number | null;
  quiz_total: number | null;
  outcome: string | null;
  started_at: string;
  finished_at: string | null;
};

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  const { id } = await context.params;
  const learner = await learnerFor(viewer, id);
  if (!learner) return json({ error: "Learner not found." }, 404);

  const progress = await sql<ProgressRow>(
    "select level, placement_score, stars, mastery, sessions_completed, last_session_at from topic_progress where learner_id = $1 and topic = $2",
    [learner.id, TOPIC],
  );
  const skills = await sql<SkillRow>(
    "select skill, correct, attempts from skill_scores where learner_id = $1 and topic = $2 order by skill",
    [learner.id, TOPIC],
  );
  const sessions = await sql<SessionRow>(
    "select id, level, quiz_score, quiz_total, outcome, started_at, finished_at from learning_sessions where learner_id = $1 order by started_at desc limit 8",
    [learner.id],
  );

  return json({
    learner,
    progress: progress[0] ?? null,
    skills,
    sessions,
  });
}
