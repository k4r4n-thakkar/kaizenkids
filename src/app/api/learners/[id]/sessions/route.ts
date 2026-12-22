import { getPack, type Level } from "@/lib/ladder";
import { sql } from "@/lib/db";
import { learnerFor } from "@/lib/learners";
import { assertTopicOpen } from "@/lib/unlock";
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
  const data = body as { level?: unknown; topic?: unknown };
  const topicId = typeof data.topic === "string" ? data.topic : "";
  if (!getPack(topicId)) return json({ error: "That topic is not on the path." }, 400);
  const locked = await assertTopicOpen(learner.id, topicId);
  if (locked) return json({ error: locked }, 403);
  if (typeof data.level !== "string" || !LEVELS.has(data.level)) {
    return json({ error: "That learning level is not available." }, 400);
  }

  const sessionId = crypto.randomUUID();
  await sql(
    "insert into learning_sessions (id, learner_id, topic, level) values ($1, $2, $3, $4)",
    [sessionId, learner.id, topicId, data.level as Level],
  );
  return json({ sessionId, topic: topicId });
}
