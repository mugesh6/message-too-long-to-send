import { test } from "node:test";
import assert from "node:assert/strict";
import { POST as initiate } from "../src/app/api/payments/ccavenue/route.ts";
import { POST as gatewayResponse } from "../src/app/api/payments/ccavenue/response/route.ts";
import { decrypt, encrypt, parseResponse } from "../src/lib/ccavenue.ts";

const KEY = "0123456789ABCDEF0123456789ABCDEF";

function withEnv(values: Record<string, string | undefined>, fn: () => Promise<void>) {
  const keys = ["CCAVENUE_MERCHANT_ID", "CCAVENUE_ACCESS_CODE", "CCAVENUE_WORKING_KEY", "CCAVENUE_ENV", "NEXT_PUBLIC_SITE_URL"];
  const saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  for (const k of keys) {
    const v = values[k];
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  return fn().finally(() => {
    for (const k of keys) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k] as string;
    }
  });
}

const configured = {
  CCAVENUE_MERCHANT_ID: "123456",
  CCAVENUE_ACCESS_CODE: "AVXX00XX00XX00XX",
  CCAVENUE_WORKING_KEY: KEY,
  CCAVENUE_ENV: "test",
  NEXT_PUBLIC_SITE_URL: "https://anandam.example",
};

const body = (over: Record<string, unknown> = {}) => ({
  cause: "education",
  scheme: "edu-uniform",
  amount: 500,
  name: "Meena Krishnan",
  email: "meena@example.com",
  phone: "9876543210",
  consent: true,
  ...over,
});

const call = (payload: unknown) =>
  initiate(
    new Request("http://localhost/api/payments/ccavenue", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );

test("encrypt/decrypt round-trips through CCAvenue's AES-128-CBC", () => {
  const plain = "merchant_id=123456&amount=500.00&order_id=AT1";
  const cipher = encrypt(plain, KEY);
  assert.match(cipher, /^[0-9a-f]+$/);
  assert.equal(decrypt(cipher, KEY), plain);
});

test("a different working key cannot read the request", () => {
  const cipher = encrypt("amount=500.00", KEY);
  assert.throws(() => decrypt(cipher, "FFFFFFFFFF0123456789ABCDEF0123"));
});

test("decrypted gateway response is parsed into fields", () => {
  const encResp = encrypt("order_status=Success&order_id=AT1&amount=2000.00&merchant_param1=Hari%20Goshala", KEY);
  const data = parseResponse(encResp, KEY);
  assert.equal(data.order_status, "Success");
  assert.equal(data.merchant_param1, "Hari Goshala");
});

test("no merchant credentials means the gateway is honestly switched off", async () => {
  await withEnv({ CCAVENUE_MERCHANT_ID: undefined, CCAVENUE_ACCESS_CODE: undefined, CCAVENUE_WORKING_KEY: undefined }, async () => {
    const res = await call(body());
    assert.equal(res.status, 503);
    const data = await res.json();
    assert.match(data.message, /not switched on/);
  });
});

test("a configured gateway returns a signed request for the bank page", async () => {
  await withEnv(configured, async () => {
    const res = await call(body());
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.action, "https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction");
    assert.equal(data.fields.access_code, configured.CCAVENUE_ACCESS_CODE);
    assert.match(data.orderId, /^AT[0-9A-Z]+$/);

    const plain = decrypt(data.fields.encRequest, KEY);
    const query = new URLSearchParams(plain);
    assert.equal(query.get("amount"), "500.00");
    assert.equal(query.get("merchant_id"), "123456");
    assert.equal(query.get("redirect_url"), "https://anandam.example/api/payments/ccavenue/response");
    assert.equal(query.get("merchant_param1"), "Educational assistance");
  });
});

test("the amount for a listed scheme comes from the server, not the browser", async () => {
  await withEnv(configured, async () => {
    const res = await call(body({ cause: "senior-citizens-home", scheme: "home-corpus", amount: 1 }));
    const data = await res.json();
    const query = new URLSearchParams(decrypt(data.fields.encRequest, KEY));
    assert.equal(query.get("amount"), "100000.00");
  });
});

test("a custom amount is required for a cause with no fixed list", async () => {
  await withEnv(configured, async () => {
    const missing = await call(body({ cause: "women-empowerment", scheme: "women-other", amount: 0 }));
    assert.equal(missing.status, 422);

    const small = await call(body({ cause: "women-empowerment", scheme: "women-other", amount: 50 }));
    assert.equal(small.status, 422);

    const ok = await call(body({ cause: "women-empowerment", scheme: "women-other", amount: 2500 }));
    assert.equal(ok.status, 200);
    const query = new URLSearchParams(decrypt((await ok.json()).fields.encRequest, KEY));
    assert.equal(query.get("amount"), "2500.00");
  });
});

test("donor details are validated before the bank is involved", async () => {
  await withEnv(configured, async () => {
    for (const payload of [
      body({ email: "not-an-email" }),
      body({ phone: "12345" }),
      body({ consent: false }),
      body({ cause: "nope" }),
      body({ scheme: "nope" }),
      body({ pan: "ABCD123" }),
      body({ pincode: "12" }),
    ]) {
      const res = await call(payload);
      assert.equal(res.status, 422);
    }
  });
});

test("a successful gateway callback lands on the thank-you page", async () => {
  await withEnv(configured, async () => {
    const encResp = encrypt(
      "order_status=Success&order_id=AT123&amount=2000.00&merchant_param1=Hari%20Goshala&tracking_id=999",
      KEY,
    );
    const res = await gatewayResponse(
      new Request("http://localhost/api/payments/ccavenue/response", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ encResp }).toString(),
      }),
    );
    assert.equal(res.status, 303);
    const location = new URL(res.headers.get("location") as string);
    assert.equal(location.pathname, "/donate/thank-you");
    assert.equal(location.searchParams.get("status"), "success");
    assert.equal(location.searchParams.get("order"), "AT123");
    assert.equal(location.searchParams.get("amount"), "2000.00");
  });
});

test("a declined payment is reported as failure, an abandoned one as cancelled", async () => {
  await withEnv(configured, async () => {
    for (const [orderStatus, expected] of [
      ["Failure", "failure"],
      ["Aborted", "cancelled"],
    ]) {
      const encResp = encrypt(`order_status=${orderStatus}&order_id=AT9&amount=500.00`, KEY);
      const res = await gatewayResponse(
        new Request("http://localhost/api/payments/ccavenue/response", {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ encResp }).toString(),
        }),
      );
      const location = new URL(res.headers.get("location") as string);
      assert.equal(location.searchParams.get("status"), expected);
    }
  });
});
