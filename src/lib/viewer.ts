import { requireIdentity } from "../../cursor/identity.js";

export type Viewer = {
  sub: string;
  name: string;
  email: string;
  kind: string;
  stage: string;
  simulated?: boolean;
};

export async function requireViewer(request: Request): Promise<Viewer | Response> {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const viewer = identity as Viewer;
  if (viewer.kind && viewer.kind !== "person") {
    return json({ error: "Sign in with your email to keep a learner's progress." }, 403);
  }
  return viewer;
}

export function ownerKey(viewer: Viewer): string {
  const stage = viewer.stage === "preview" ? "preview" : "production";
  return `${stage}:${viewer.sub}`;
}

export function json(data: unknown, status = 200): Response {
  return Response.json(data, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}
