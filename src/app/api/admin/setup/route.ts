import {
  CSRF_COOKIE,
  SESSION_COOKIE,
  checkThrottle,
  countUsers,
  createSessionToken,
  createUser,
  cookieOptions,
  csrfCookieOptions,
  newCsrfToken,
  recordFailure,
} from "@/lib/cms/auth";
import { fail, ok, readJson } from "@/lib/cms/http";
import { retireSetupToken, setupToken, setupTokenHint, setupTokenMatches } from "@/lib/cms/setup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

/**
 * Tells the login page whether the first administrator still has to be created.
 * The token value itself is never returned: only where its owner can read it.
 */
export async function GET() {
  const needsSetup = (await countUsers()) === 0;
  // Make sure the token exists before the login page points at its file.
  if (needsSetup) await setupToken();
  return ok({
    needsSetup,
    setupTokenRequired: needsSetup,
    setupTokenHint: needsSetup ? setupTokenHint() : "",
  });
}

/** First run only, and only with the private setup token: no public registration. */
export async function POST(request: Request) {
  if ((await countUsers()) > 0) return fail("An administrator already exists.", 409);

  const throttle = checkThrottle(`setup:${clientIp(request)}`);
  if (throttle.blocked) {
    return fail(`Too many attempts. Please wait ${Math.ceil(throttle.retryAfter / 60)} minutes.`, 429);
  }
  recordFailure(`setup:${clientIp(request)}`);

  const body = await readJson(request);
  const setupToken = String(body?.setupToken ?? "").trim();
  if (!(await setupTokenMatches(setupToken))) {
    return fail(
      "The setup token is not correct. It is kept in the setup-token.txt file of the data folder, or in ANANDAM_SETUP_TOKEN.",
      403,
    );
  }

  const name = String(body?.name ?? "").trim();
  const username = String(body?.username ?? "").trim();
  const password = String(body?.password ?? "");

  let user;
  try {
    user = await createUser({ username, name, password, role: "admin", email: String(body?.email ?? "") });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Could not create the account.", 422);
  }

  await retireSetupToken();

  const token = await createSessionToken(user);
  const csrf = newCsrfToken();
  const response = ok({ user: { id: user.id, username: user.username, name: user.name, role: user.role }, csrf }, { status: 201 });
  response.cookies.set(SESSION_COOKIE, token, cookieOptions());
  response.cookies.set(CSRF_COOKIE, csrf, csrfCookieOptions());
  return response;
}
