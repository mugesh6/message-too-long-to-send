import { NextResponse } from "next/server";

type Payload = Record<string, unknown> & { type?: string; email?: string };

const TYPES = ["newsletter", "enquiry", "pledge", "volunteer"] as const;
type FormType = (typeof TYPES)[number];

const emailOk = (v: unknown) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const str = (v: unknown, max = 4000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Best-effort per-IP throttle. Serverless instances do not share this map, so it supplements
// (never replaces) the host's own rate limiting.
const WINDOW_MS = 60_000;
const LIMIT = 8;
const hits = new Map<string, number[]>();

function throttled(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function fail(status: number, code: string, message: string, requestId: string, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ error: { code, message }, message, requestId, ...extra }, { status });
}

export async function POST(request: Request) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const started = Date.now();
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const finish = (status: number, type: string) =>
    console.log(
      JSON.stringify({
        level: status >= 500 ? "error" : "info",
        msg: "forms.submission",
        requestId,
        type,
        status,
        durationMs: Date.now() - started,
      }),
    );

  if (throttled(ip)) {
    finish(429, "-");
    return fail(429, "rate_limited", "Too many submissions from this connection. Please try again in a minute.", requestId);
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    finish(400, "-");
    return fail(400, "invalid_json", "The request could not be read.", requestId);
  }

  const type = str(body.type, 32);
  if (!TYPES.includes(type as FormType)) {
    finish(400, type || "-");
    return fail(400, "unknown_type", "Unknown form type.", requestId);
  }
  if (!emailOk(body.email)) {
    finish(422, type);
    return fail(422, "invalid_email", "A valid email address is required.", requestId);
  }
  if (type !== "newsletter" && body.consent !== true) {
    finish(422, type);
    return fail(422, "consent_required", "Please tick the consent box so the office may contact you.", requestId);
  }
  if (type === "pledge" && body.amount !== undefined) {
    if (typeof body.amount !== "number" || !Number.isFinite(body.amount) || body.amount <= 0 || body.amount > 10_000_000) {
      finish(422, type);
      return fail(422, "invalid_amount", "Please enter a pledge amount between 1 and 10,000,000.", requestId);
    }
  }

  const record = {
    requestId,
    type,
    receivedAt: new Date().toISOString(),
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 32),
    topic: str(body.topic ?? body.purpose ?? body.role, 120),
    message: str(body.message ?? body.note, 6000),
    amount: typeof body.amount === "number" ? body.amount : undefined,
    monthly: body.monthly === true,
    consent: body.consent === true,
  };

  // Delivery is intentionally explicit: the Trust must configure a mailbox or CRM webhook.
  // Until then nothing is silently discarded and nothing is pretended to have been sent.
  const endpoint = process.env.ANANDAM_FORMS_ENDPOINT;
  if (!endpoint) {
    console.warn("[forms] ANANDAM_FORMS_ENDPOINT is not set; submission not delivered", { requestId, type });
    finish(503, type);
    return NextResponse.json(
      {
        error: { code: "not_configured", message: "Form delivery is not configured." },
        configured: false,
        requestId,
        message:
          "Form delivery is not configured (ANANDAM_FORMS_ENDPOINT). The Trust office must connect a mailbox or webhook before submissions can be received.",
      },
      { status: 503 },
    );
  }

  let status = 0;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": requestId,
        ...(process.env.ANANDAM_FORMS_TOKEN ? { Authorization: `Bearer ${process.env.ANANDAM_FORMS_TOKEN}` } : {}),
      },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    status = res.status;
    if (!res.ok) throw new Error(`Upstream responded ${res.status}`);
  } catch (error) {
    console.error("[forms] delivery failed", { requestId, type, status, error: String(error) });
    finish(502, type);
    return fail(
      502,
      "delivery_failed",
      "We could not reach the Trust office just now. Please call 044-26860099.",
      requestId,
    );
  }

  finish(200, type);

  const messages: Record<FormType, string> = {
    newsletter: "You are on the list. The next letter arrives at the start of the month.",
    enquiry: "Thank you. The office will reply within two working days.",
    pledge: "Thank you. The office will call you to complete the transfer and issue the 80G receipt.",
    volunteer: "Thank you. We will send you the next orientation date and the safeguarding briefing.",
  };

  return NextResponse.json({ ok: true, requestId, message: messages[type as FormType] });
}
