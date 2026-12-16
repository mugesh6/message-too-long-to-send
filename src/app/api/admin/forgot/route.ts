import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { checkThrottle, createPasswordReset, recordFailure, resetLink } from "@/lib/cms/auth";
import { mailConfigured, sendMail } from "@/lib/cms/mail";
import { fail, ok, readJson } from "@/lib/cms/http";
import { DATA_DIR } from "@/lib/cms/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESET_LOG = path.join(DATA_DIR, "password-resets.log");

function baseUrl(request: Request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : "";
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  const throttle = checkThrottle(`forgot:${ip}`);
  if (throttle.blocked) {
    return fail(`Too many requests. Please wait ${Math.ceil(throttle.retryAfter / 60)} minutes.`, 429);
  }
  recordFailure(`forgot:${ip}`);

  const body = await readJson(request);
  const identifier = String(body?.identifier ?? "").slice(0, 120);
  // The reply never says whether the account exists, so this page cannot be used
  // to find out who has a login.
  const answer = () =>
    NextResponse.json(
      { ok: true, mailConfigured: mailConfigured() },
      { headers: { "Cache-Control": "no-store" } },
    );

  const reset = await createPasswordReset(identifier);
  if (!reset) return answer();

  const link = resetLink(baseUrl(request), reset.token);
  const sent = await sendMail({
    to: reset.user.email,
    subject: "Reset your Anandam dashboard password",
    text: [
      `Hello ${reset.user.name},`,
      "",
      "Someone asked to reset the password for your Anandam Trust dashboard account.",
      "If it was you, open this link within 30 minutes and choose a new password:",
      "",
      link,
      "",
      "If it was not you, nothing has changed. Ignore this message.",
      "",
      "Anandam Trust · Chennai",
    ].join("\n"),
  });

  if (!sent) {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      // The file holds usable reset links: owner-only, never group or world readable.
      await fs.appendFile(
        RESET_LOG,
        `${new Date().toISOString()} ${reset.user.username} ${link}\n`,
        { encoding: "utf8", mode: 0o600 },
      );
      await fs.chmod(RESET_LOG, 0o600).catch(() => {});
    } catch (error) {
      console.error(
        JSON.stringify({
          level: "error",
          msg: "password_reset.log_failed",
          error: error instanceof Error ? error.message : "unknown",
        }),
      );
      return fail("The reset link could not be delivered. Ask another administrator to reset the password.", 503);
    }
  }

  console.log(
    JSON.stringify({
      level: "info",
      msg: "password_reset.requested",
      user: reset.user.username,
      delivered: sent ? "email" : "server log",
    }),
  );

  return answer();
}

export async function GET() {
  return ok({ mailConfigured: mailConfigured() });
}
