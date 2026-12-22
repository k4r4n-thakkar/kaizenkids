import { TOPIC, type Level } from "@/lib/curriculum";
import { sql } from "@/lib/db";
import { learnerFor } from "@/lib/learners";
import { json, requireViewer } from "@/lib/viewer";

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
    return json({ error: "The lesson could not start." }, 400);
  }
  const level = (body as { level?: unknown }).level;
  if (typeof level !== "string" || !LEVELS.has(level)) {
    return json({ error: "That learning level is not available." }, 400);
  }

  const sessionId = crypto.randomUUID();
  await sql(
    "insert into learning_sessions (id, learner_id, topic, level) values ($1, $2, $3, $4)",
    [sessionId, learner.id, TOPIC, level as Level],
  );
  return json({ sessionId });
}
