import { NextResponse } from "next/server";
import { CSRF_COOKIE, SESSION_COOKIE, cookieOptions } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { ...cookieOptions(), maxAge: 0 });
  response.cookies.set(CSRF_COOKIE, "", { sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
