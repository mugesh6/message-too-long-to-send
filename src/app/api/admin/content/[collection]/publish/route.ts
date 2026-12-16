import { guard, isResponse, fail, ok } from "@/lib/cms/http";
import { discardDraft, publishDraft, readDoc, type CollectionName } from "@/lib/cms/store";
import { schemaFor } from "@/lib/cms/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!schemaFor(collection)) return fail("Unknown collection.", 404);

  const user = await guard(request);
  if (isResponse(user)) return user;

  const body = (await request.json().catch(() => ({}))) as { action?: string };
  const action = body.action === "discard" ? "discard" : "publish";

  if (action === "discard") {
    const doc = await discardDraft(collection as never, user.name);
    return ok({ action, doc });
  }

  const before = await readDoc(collection as CollectionName);
  if (before.draft === null) return fail("There is no draft to publish. Save your changes first.", 422);

  const doc = await publishDraft(collection as never, user.name);
  return ok({ action, doc });
}
