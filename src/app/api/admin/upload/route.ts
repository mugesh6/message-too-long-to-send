import { guard, isResponse, fail, ok } from "@/lib/cms/http";
import { deleteMedia, listMedia, saveMedia, type MediaKind } from "@/lib/cms/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await guard(request);
  if (isResponse(user)) return user;
  const files = await listMedia();
  return ok({ files: files.sort((a, b) => a.name.localeCompare(b.name)) });
}

export async function POST(request: Request) {
  const user = await guard(request);
  if (isResponse(user)) return user;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("The upload could not be read.", 422);
  }

  const file = form.get("file");
  if (!(file instanceof File)) return fail("No file was sent.", 422);

  const kind: MediaKind = form.get("kind") === "pdf" ? "pdf" : "image";
  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const saved = await saveMedia(buffer, kind, file.name);
    return ok(saved, { status: 201 });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The file could not be saved.", 422);
  }
}

/** Deleting is for administrators only: a removed file leaves a broken image anywhere it was used. */
export async function DELETE(request: Request) {
  const user = await guard(request, "admin");
  if (isResponse(user)) return user;

  const name = new URL(request.url).searchParams.get("name") ?? "";
  if (!name) return fail("Which file should be removed?", 422);
  const removed = await deleteMedia(name);
  if (!removed) return fail("That file is no longer in the library.", 404);
  return ok({ removed: name });
}
