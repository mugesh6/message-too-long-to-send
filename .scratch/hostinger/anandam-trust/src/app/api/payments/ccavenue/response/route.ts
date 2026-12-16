import { NextResponse } from "next/server";
import { ccaConfig, parseResponse } from "@/lib/ccavenue";
import { isDemo } from "@/lib/site-mode";

const STATUS: Record<string, string> = {
  success: "success",
  failure: "failure",
  aborted: "cancelled",
  invalid: "failure",
};

export async function POST(request: Request) {
  const base = new URL(request.url).origin;
  // Nothing can be charged on the review copy, so a stray gateway callback goes back to the desk.
  if (isDemo()) {
    return NextResponse.redirect(`${base}/donate?payment=demo`, 303);
  }

  const config = ccaConfig();
  if (!config) {
    return NextResponse.redirect(`${base}/donate/thank-you?status=unknown`, 303);
  }

  let encResp = "";
  try {
    const form = await request.formData();
    encResp = String(form.get("encResp") ?? "");
  } catch {
    encResp = "";
  }

  let data: Record<string, string> = {};
  try {
    if (encResp) data = parseResponse(encResp, config.workingKey);
  } catch {
    console.error(JSON.stringify({ level: "error", msg: "donation.response_undecryptable" }));
  }

  const status = STATUS[(data.order_status ?? "").toLowerCase()] ?? "unknown";
  const target = new URL(`${base}/donate/thank-you`);
  target.searchParams.set("status", status);
  if (data.order_id) target.searchParams.set("order", data.order_id.slice(0, 40));
  if (data.amount) target.searchParams.set("amount", data.amount.slice(0, 20));
  if (data.merchant_param1) target.searchParams.set("cause", data.merchant_param1.slice(0, 80));

  console.log(
    JSON.stringify({
      level: status === "success" ? "info" : "warn",
      msg: "donation.response",
      status: data.order_status ?? "unknown",
      orderId: data.order_id ?? null,
      amount: data.amount ?? null,
      trackingId: data.tracking_id ?? null,
      mode: config.mode,
    }),
  );

  return NextResponse.redirect(target.toString(), 303);
}

export async function GET(request: Request) {
  return NextResponse.redirect(`${new URL(request.url).origin}/donate`, 303);
}
