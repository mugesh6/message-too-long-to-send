import { consumePasswordReset } from "@/lib/cms/auth";
import { fail, ok, readJson } from "@/lib/cms/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await readJson(request);
  const token = String(body?.token ?? "").trim();
  const password = String(body?.password ?? "");
  if (!token) return fail("That reset link is missing its token. Ask for a new link.", 422);
  if (!password) return fail("Choose a new password.", 422);

  try {
    const user = await consumePasswordReset(token, password);
    if (!user) {
      return fail("That reset link has expired or has already been used. Ask for a new link.", 422);
    }
    return ok({ ok: true, username: user.username });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The password could not be changed.", 422);
  }
}
