import { sql } from "./db";
import { ownerKey, type Viewer } from "./viewer";

export async function rememberAccount(viewer: Viewer): Promise<void> {
  if (viewer.kind && viewer.kind !== "person") return;
  const email = viewer.email.trim().toLowerCase();
  if (!email) return;
  await sql(
    `insert into family_accounts (owner_key, email, display_name)
     values ($1, $2, $3)
     on conflict (owner_key) do update
       set email = excluded.email,
           display_name = excluded.display_name,
           updated_at = now()`,
    [ownerKey(viewer), email, viewer.name.trim()],
  );
}
