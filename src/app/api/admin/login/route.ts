import { NextResponse } from "next/server";
import {
  CSRF_COOKIE,
  SESSION_COOKIE,
  checkThrottle,
  clearFailures,
  cookieOptions,
  createSessionToken,
  csrfCookieOptions,
  markLogin,
  newCsrfToken,
  readUsers,
  recordFailure,
  throttleKey,
  verifyPassword,
} from "@/lib/cms/auth";
import { fail, ok, readJson } from "@/lib/cms/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await readJson(request);
  const username = String(body?.username ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");
  if (!username || !password) return fail("Enter your username and password.", 422);

  const key = throttleKey(request, username);
  const throttle = checkThrottle(key);
  if (throttle.blocked) {
    return NextResponse.json(
      { error: `Too many attempts. Try again in ${Math.ceil(throttle.retryAfter / 60)} minutes.` },
      { status: 429, headers: { "retry-after": String(throttle.retryAfter) } }
    );
  }

  const user = (await readUsers()).find((entry) => entry.username === username);
  if (!user || !verifyPassword(user, password)) {
    recordFailure(key);
    return fail("That username and password do not match.", 401);
  }

  clearFailures(key);
  await markLogin(user.id);
  const token = await createSessionToken(user);
  const csrf = newCsrfToken();

  const response = ok({
    user: { id: user.id, username: user.username, name: user.name, role: user.role },
    csrf,
  });
  response.cookies.set(SESSION_COOKIE, token, cookieOptions());
  response.cookies.set(CSRF_COOKIE, csrf, csrfCookieOptions());
  return response;
}
