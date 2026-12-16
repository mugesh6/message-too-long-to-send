import { NextResponse } from "next/server";
import { currentUser } from "@/lib/cms/auth";
import { createBackup, restoreBackup } from "@/lib/cms/backup";
import { fail, guard, isResponse } from "@/lib/cms/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return fail("Please sign in again.", 401);

  const backup = await createBackup();
  const stamp = new Date().toISOString().slice(0, 10);
  return new NextResponse(JSON.stringify(backup), {
    headers: {
      "content-type": "application/json",
      "content-disposition": `attachment; filename="anandam-backup-${stamp}.json"`,
      "cache-control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  const actor = await guard(request, "admin");
  if (isResponse(actor)) return actor;

  const body = (await request.json().catch(() => null)) as { backup?: unknown } | null;
  if (!body || body.backup === undefined) return fail("No backup was sent.", 422);

  try {
    const result = await restoreBackup(body.backup, actor.name);
    return NextResponse.json({ restored: result });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The backup could not be restored.", 422);
  }
}
