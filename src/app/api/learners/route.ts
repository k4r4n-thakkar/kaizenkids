import { AVATARS } from "@/lib/curriculum";
import { sql } from "@/lib/db";
import { cleanName, type LearnerRow } from "@/lib/learners";
import { rememberAccount } from "@/lib/account";
import { json, ownerKey, requireViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  await rememberAccount(viewer);
  const rows = await sql<LearnerRow>(
    "select id, name, avatar, grade, created_at from learners where owner_key = $1 order by created_at asc",
    [ownerKey(viewer)],
  );
  return json({ learners: rows });
}

export async function POST(request: Request) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  await rememberAccount(viewer);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Please send a name, avatar, and grade." }, 400);
  }
  const data = body as { name?: unknown; avatar?: unknown; grade?: unknown };
  const name = cleanName(data.name);
  const avatar = typeof data.avatar === "string" ? data.avatar : "";
  const grade = typeof data.grade === "number" ? data.grade : Number(data.grade);
  if (!name) return json({ error: "Use a short name with letters or numbers." }, 400);
  if (!AVATARS.some((item) => item.id === avatar)) return json({ error: "Pick one of the pictures." }, 400);
  if (!Number.isInteger(grade) || grade < 1 || grade > 8) return json({ error: "Pick a grade from 1 to 8." }, 400);

  const existing = await sql<{ count: string }>(
    "select count(*)::text as count from learners where owner_key = $1",
    [ownerKey(viewer)],
  );
  if (Number(existing[0]?.count ?? 0) >= 12) {
    return json({ error: "This family already has 12 learners." }, 400);
  }

  const id = crypto.randomUUID();
  await sql(
    "insert into learners (id, owner_key, name, avatar, grade) values ($1, $2, $3, $4, $5)",
    [id, ownerKey(viewer), name, avatar, grade],
  );
  return json({ learner: { id, name, avatar, grade } }, 201);
}
