import { NextResponse } from "next/server";
import { PREVIEW_COOKIE } from "@/lib/cms/preview";
import { currentUser } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Opens a real page with the unpublished draft visible, for signed-in staff. */
export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.redirect(new URL("/admin/login", request.url));

  const url = new URL(request.url);
  const target = url.searchParams.get("to") ?? "/";
  const safeTarget = target.startsWith("/") && !target.startsWith("//") && !target.includes("..") ? target : "/";

  const response = NextResponse.redirect(new URL(safeTarget, request.url));
  if (url.searchParams.get("off") === "1") {
    response.cookies.set(PREVIEW_COOKIE, "", { path: "/", maxAge: 0 });
  } else {
    response.cookies.set(PREVIEW_COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 3600 });
  }
  return response;
}
