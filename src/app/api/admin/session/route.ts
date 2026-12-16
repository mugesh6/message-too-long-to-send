import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { CSRF_COOKIE, csrfCookieOptions, currentUser, newCsrfToken, SESSION_COOKIE, cookieOptions } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  const jar = await cookies();
  let csrf = jar.get(CSRF_COOKIE)?.value;
  const response = NextResponse.json({ user, csrf: user ? csrf ?? null : null });
  if (user && !csrf) {
    csrf = newCsrfToken();
    response.cookies.set(CSRF_COOKIE, csrf, csrfCookieOptions());
    response.headers.set("x-csrf", csrf);
  }
  if (!user) {
    response.cookies.set(SESSION_COOKIE, "", { ...cookieOptions(), maxAge: 0 });
  }
  return response;
}
