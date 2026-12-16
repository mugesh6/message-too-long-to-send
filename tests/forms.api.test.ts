import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { POST } from "../src/app/api/forms/route.ts";

type Received = { path: string; idem?: string; auth?: string; body: Record<string, unknown> };

const received: Received[] = [];
let okServer: Server | undefined;
let failServer: Server | undefined;

function listening(server: Server) {
  return new Promise<number>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve((server.address() as { port: number }).port));
  });
}

let okPort = 0;
let failPort = 0;
let ipCounter = 0;

function call(body: unknown, opts: { ip?: string; raw?: string } = {}) {
  const ip = opts.ip ?? `10.0.0.${++ipCounter}`;
  return POST(
    new Request("http://localhost/api/forms", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: opts.raw ?? JSON.stringify(body),
    }),
  );
}

before(async () => {
  okServer = createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      received.push({
        path: req.url ?? "",
        idem: req.headers["idempotency-key"] as string | undefined,
        auth: req.headers.authorization,
        body: JSON.parse(raw || "{}"),
      });
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"ok":true}');
    });
  });
  failServer = createServer((_req, res) => {
    res.writeHead(500);
    res.end("boom");
  });
  okPort = await listening(okServer);
  failPort = await listening(failServer);
});

after(async () => {
  delete process.env.ANANDAM_FORMS_ENDPOINT;
  delete process.env.ANANDAM_FORMS_TOKEN;
  await Promise.all([okServer, failServer].map((s) => new Promise<void>((r) => (s ? s.close(() => r()) : r()))));
});

test("rejects malformed JSON with 400 invalid_json", async () => {
  const res = await call(null, { raw: "{not json" });
  const json = await res.json();
  assert.equal(res.status, 400);
  assert.equal(json.error.code, "invalid_json");
  assert.ok(json.requestId, "every response carries a request id");
});

test("rejects an unknown form type", async () => {
  const res = await call({ type: "spam", email: "a@example.com" });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).error.code, "unknown_type");
});

test("rejects an invalid email", async () => {
  const res = await call({ type: "newsletter", email: "nope" });
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error.code, "invalid_email");
});

test("requires consent for contactable forms", async () => {
  const res = await call({ type: "enquiry", email: "a@example.com" });
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error.code, "consent_required");
});

test("rejects a non-positive pledge amount", async () => {
  const res = await call({ type: "pledge", email: "a@example.com", consent: true, amount: -5 });
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error.code, "invalid_amount");
});

test("returns 503 and never claims success when no endpoint is configured", async () => {
  delete process.env.ANANDAM_FORMS_ENDPOINT;
  const res = await call({ type: "newsletter", email: "a@example.com" });
  const json = await res.json();
  assert.equal(res.status, 503);
  assert.equal(json.configured, false);
  assert.equal(json.ok, undefined, "must not report ok:true without delivery");
});

test("forwards a valid pledge to the endpoint with an idempotency key", async () => {
  process.env.ANANDAM_FORMS_ENDPOINT = `http://127.0.0.1:${okPort}/hook`;
  process.env.ANANDAM_FORMS_TOKEN = "test-token";
  received.length = 0;

  const res = await call({
    type: "pledge",
    email: "Asha@Example.com",
    name: "Asha",
    phone: "9876543210",
    consent: true,
    amount: 5000,
    monthly: true,
    note: "For the school",
  });
  const json = await res.json();

  assert.equal(res.status, 200);
  assert.equal(json.ok, true);
  assert.equal(received.length, 1);
  const hit = received[0];
  assert.equal(hit.path, "/hook");
  assert.equal(hit.auth, "Bearer test-token");
  assert.equal(hit.idem, json.requestId, "idempotency key matches the returned request id");
  assert.equal(hit.body.email, "asha@example.com", "email is normalised");
  assert.equal(hit.body.amount, 5000);
  assert.equal(hit.body.monthly, true);
  assert.equal(hit.body.consent, true);
});

test("returns 502 when the endpoint fails", async () => {
  process.env.ANANDAM_FORMS_ENDPOINT = `http://127.0.0.1:${failPort}/hook`;
  const res = await call({ type: "enquiry", email: "a@example.com", consent: true });
  assert.equal(res.status, 502);
  assert.equal((await res.json()).error.code, "delivery_failed");
});

test("returns 502 when the endpoint is unreachable", async () => {
  process.env.ANANDAM_FORMS_ENDPOINT = "http://127.0.0.1:1/hook";
  const res = await call({ type: "enquiry", email: "a@example.com", consent: true });
  assert.equal(res.status, 502);
});

test("rate-limits one IP after 8 submissions in a minute", async () => {
  delete process.env.ANANDAM_FORMS_ENDPOINT;
  const ip = "203.0.113.7";
  const statuses: number[] = [];
  for (let i = 0; i < 9; i++) {
    statuses.push((await call({ type: "newsletter", email: "a@example.com" }, { ip })).status);
  }
  assert.deepEqual(statuses.slice(0, 8), Array(8).fill(503));
  assert.equal(statuses[8], 429, "the ninth request from the same IP is throttled");
});
