import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

// CCAvenue (non-seamless kit) encrypts the request with AES-128-CBC. The key is
// md5(working key) used as 16 raw bytes, the IV is the byte sequence 0x00–0x0f,
// padding is PKCS#7 and the ciphertext travels as a lowercase hex string.

const IV = Buffer.from([0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f]);

const keyFor = (workingKey: string) => Buffer.from(createHash("md5").update(workingKey).digest("hex"), "hex");

export function encrypt(plain: string, workingKey: string) {
  const cipher = createCipheriv("aes-128-cbc", keyFor(workingKey), IV);
  return Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]).toString("hex");
}

export function decrypt(cipherHex: string, workingKey: string) {
  const decipher = createDecipheriv("aes-128-cbc", keyFor(workingKey), IV);
  return Buffer.concat([decipher.update(Buffer.from(cipherHex, "hex")), decipher.final()]).toString("utf8");
}

export type CcaConfig = {
  merchantId: string;
  accessCode: string;
  workingKey: string;
  mode: "sandbox" | "live";
};

/** Reads the merchant credentials from the environment. Null means online payment is not switched on. */
export function ccaConfig(): CcaConfig | null {
  const merchantId = process.env.CCAVENUE_MERCHANT_ID?.trim();
  const accessCode = process.env.CCAVENUE_ACCESS_CODE?.trim();
  const workingKey = process.env.CCAVENUE_WORKING_KEY?.trim();
  if (!merchantId || !accessCode || !workingKey) return null;
  return {
    merchantId,
    accessCode,
    workingKey,
    mode: process.env.CCAVENUE_ENV?.trim().toLowerCase() === "live" ? "live" : "sandbox",
  };
}

export const checkoutUrl = (mode: CcaConfig["mode"]) =>
  mode === "live"
    ? "https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction"
    : "https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction";

export type DonationOrder = {
  orderId: string;
  amount: number;
  cause: string;
  scheme: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  pan?: string;
  note?: string;
};

export function newOrderId() {
  return `AT${Date.now().toString(36).toUpperCase()}${randomBytes(3).toString("hex").toUpperCase()}`;
}

/** The query-string payload CCAvenue expects, before encryption. */
export function orderFields(config: CcaConfig, order: DonationOrder, origin: string) {
  const base = origin.replace(/\/$/, "");
  const redirect = `${base}/api/payments/ccavenue/response`;
  const fields: Record<string, string> = {
    merchant_id: config.merchantId,
    order_id: order.orderId,
    currency: "INR",
    amount: order.amount.toFixed(2),
    language: "EN",
    redirect_url: redirect,
    cancel_url: `${base}/api/payments/ccavenue/cancel?order=${encodeURIComponent(order.orderId)}`,
    billing_name: order.name,
    billing_address: order.address || "Anna Street, Gangai Nagar",
    billing_city: order.city || "Chennai",
    billing_state: order.state || "Tamil Nadu",
    billing_zip: order.pincode || "600053",
    billing_country: "India",
    billing_tel: order.phone,
    billing_email: order.email,
    delivery_name: order.name,
    delivery_address: order.address || "Anna Street, Gangai Nagar",
    delivery_city: order.city || "Chennai",
    delivery_state: order.state || "Tamil Nadu",
    delivery_zip: order.pincode || "600053",
    delivery_country: "India",
    delivery_tel: order.phone,
    delivery_email: order.email,
    merchant_param1: order.cause.slice(0, 100),
    merchant_param2: order.scheme.slice(0, 100),
    merchant_param3: (order.note || "").slice(0, 100),
    merchant_param4: (order.pan || "").slice(0, 20),
  };
  return Object.entries(fields)
    .map(([k, v]) => `${k}=${String(v).replace(/[&=]/g, " ")}`)
    .join("&");
}

/** Parses the decrypted `encResp` returned by CCAvenue. */
export function parseResponse(encResp: string, workingKey: string) {
  const plain = decrypt(encResp.trim(), workingKey);
  const out: Record<string, string> = {};
  for (const pair of plain.split("&")) {
    const [k, ...rest] = pair.split("=");
    if (!k) continue;
    const raw = rest.join("=");
    try {
      out[decodeURIComponent(k)] = decodeURIComponent(raw.replace(/\+/g, " "));
    } catch {
      out[k] = raw;
    }
  }
  return out;
}
