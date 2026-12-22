import { sql } from "./db";
import { ownerKey, type Viewer } from "./viewer";

export type LearnerRow = {
  id: string;
  name: string;
  avatar: string;
  grade: number;
  created_at: string;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID.test(value);
}

export async function learnerFor(viewer: Viewer, learnerId: string): Promise<LearnerRow | null> {
  if (!isUuid(learnerId)) return null;
  const rows = await sql<LearnerRow>(
    "select id, name, avatar, grade, created_at from learners where id = $1 and owner_key = $2",
    [learnerId, ownerKey(viewer)],
  );
  return rows[0] ?? null;
}

export function cleanName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.trim().replace(/\s+/g, " ");
  if (name.length < 1 || name.length > 24) return null;
  if (!/^[\p{L}\p{N} .'-]+$/u.test(name)) return null;
  return name;
}
