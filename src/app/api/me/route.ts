import { rememberAccount } from "@/lib/account";
import { requireViewer, json } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const viewer = await requireViewer(request);
  if (viewer instanceof Response) return viewer;
  await rememberAccount(viewer);
  return json({
    name: viewer.name || "Friend",
    email: viewer.email || "",
    simulated: Boolean(viewer.simulated),
  });
}
