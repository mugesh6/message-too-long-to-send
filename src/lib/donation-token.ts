import crypto from "node:crypto";
import { serverSigningKey } from "./cms/auth";

// A donor's result page shows their name, cause and amount, so the page must not
// trust a bare order number in the URL: order numbers run in sequence and anyone
// could type the next one. The payment routes hand the browser a signature made
// with the dashboard's server-only key, and the page renders a record only when
// that signature matches the order in the link.

const sign = (value: string, secret: string) =>
  crypto.createHmac("sha256", secret).update(`donation-result:${value}`).digest("base64url").slice(0, 32);

export async function donationResultToken(orderId: string): Promise<string> {
  return sign(orderId, await serverSigningKey());
}

export async function donationResultTokenMatches(orderId: string, token: string | undefined): Promise<boolean> {
  if (!orderId || !token) return false;
  const expected = await donationResultToken(orderId);
  const given = Buffer.from(token);
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}
