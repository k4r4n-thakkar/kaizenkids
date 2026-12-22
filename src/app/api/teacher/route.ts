import { askTeacher } from "@/lib/teacher";
import { learnerFor } from "@/lib/learners";
import { json, requireViewer } from "@/lib/viewer";
import type { Level } from "@/lib/curriculum";

export const dynamic = "force-dynamic";

const LEVELS = new Set(["sprout", "grower", "explorer"]);

export async function POST(request: Request) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Ask a short question." }, 400);
  }
  const data = body as { message?: unknown; level?: unknown; reelId?: unknown; learnerId?: unknown };
  if (typeof data.learnerId !== "string" || typeof data.message !== "string") {
    return json({ error: "Ask a short question." }, 400);
  }
  if (data.message.length > 280) return json({ error: "Please ask a shorter question." }, 400);
  if (typeof data.level !== "string" || !LEVELS.has(data.level)) {
    return json({ error: "That learning level is not available." }, 400);
  }
  const learner = await learnerFor(viewer, data.learnerId);
  if (!learner) return json({ error: "Learner not found." }, 404);

  const reelId = typeof data.reelId === "string" ? data.reelId.slice(0, 40) : null;
  const turn = askTeacher({
    message: data.message,
    level: data.level as Level,
    reelId,
    learnerName: learner.name,
  });
  return json(turn);
}
