import { NextResponse } from "next/server";
import { ccaConfig, parseResponse } from "@/lib/ccavenue";
import { isDemo } from "@/lib/site-mode";
import { applyGatewayResult, findDonation, verifyGatewaySuccess, type DonationStatus } from "@/lib/donations";
import { donationResultToken } from "@/lib/donation-token";
import { sendDonorAcknowledgement } from "@/lib/donor-mail";

// `unknown` is kept for a callback that cannot be read at all, so the donor sees
// that the payment state is not confirmed rather than a false failure.
const STATUS: Record<string, DonationStatus> = {
  success: "success",
  failure: "failed",
  aborted: "cancelled",
  invalid: "failed",
};

const money = (value: string | undefined) => {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : undefined;
};

async function readEncResp(request: Request) {
  const asGet = new URL(request.url).searchParams.get("encResp");
  if (asGet) return asGet;
  try {
    const form = await request.formData();
    return String(form.get("encResp") ?? "");
  } catch {
    return "";
  }
}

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

  const encResp = await readEncResp(request);

  let data: Record<string, string> = {};
  let readable = false;
  try {
    if (encResp) {
      data = parseResponse(encResp, config.workingKey);
      readable = true;
    }
  } catch {
    console.error(JSON.stringify({ level: "error", msg: "donation.response_undecryptable" }));
  }

  const orderId = (data.order_id ?? "").trim().slice(0, 40);
  const reported = (data.order_status ?? "").toLowerCase();
  const reportedStatus = STATUS[reported];

  const record = readable && orderId ? await findDonation(orderId) : null;
  let pageStatus = "unknown";

  if (!record) {
    // An unreadable callback, an unknown order, or one we never issued: nothing is shown as paid.
    console.warn(
      JSON.stringify({
        level: "warn",
        msg: readable ? "donation.response_unknown_order" : "donation.response_without_order",
        orderId: orderId || null,
        reported: reported || "none",
      }),
    );
  } else if (!reportedStatus) {
    console.warn(JSON.stringify({ level: "warn", msg: "donation.response_unmapped_status", orderId, reported: reported || "none" }));
  } else if (reportedStatus === "success") {
    // A success callback is only accepted when the order, the amount and the
    // currency match what this donation was created with. A mismatch (a broken,
    // replayed or tampered callback) is left pending for the office to reconcile
    // with the bank instead of being shown to the donor as a receipt.
    const check = verifyGatewaySuccess(record, data);
    if (!check.ok) {
      console.error(
        JSON.stringify({
          level: "error",
          msg: "donation.verification_failed",
          orderId,
          code: check.code,
          expectedAmount: record.amount,
          reportedAmount: data.amount ?? null,
          reportedCurrency: data.currency ?? null,
        }),
      );
      await applyGatewayResult(orderId, {
        status: "pending",
        orderStatus: data.order_status,
        statusMessage: check.reason,
        note: `Not accepted automatically: ${check.reason}`,
      });
    } else {
      const recorded = await applyGatewayResult(orderId, {
        status: "success",
        trackingId: data.tracking_id,
        bankRefNo: data.bank_ref_no,
        paymentMode: data.payment_mode,
        orderStatus: data.order_status,
        statusMessage: data.status_message,
        failureMessage: data.failure_message,
        cardName: data.card_name,
        amount: money(data.amount),
        note: `Gateway reported ${data.order_status} for ₹${record.amount.toFixed(2)} · matched to order ${orderId}`,
      });
      if (recorded?.status === "success") {
        pageStatus = "success";
        // Best effort: a mail failure must never change what the donor sees,
        // and the claim in claimAcknowledgement stops a retried callback sending it twice.
        await sendDonorAcknowledgement(recorded.orderId).catch(() => false);
      }
    }
  } else {
    const recorded = await applyGatewayResult(orderId, {
      status: reportedStatus,
      trackingId: data.tracking_id,
      bankRefNo: data.bank_ref_no,
      paymentMode: data.payment_mode,
      orderStatus: data.order_status,
      statusMessage: data.status_message,
      failureMessage: data.failure_message,
      cardName: data.card_name,
      amount: money(data.amount),
      note: `Gateway reported ${data.order_status}`,
    });
    if (recorded) {
      pageStatus = recorded.status === "success" ? "success" : recorded.status === "cancelled" ? "cancelled" : "failure";
    }
  }

  // The donor's page reads the register through this signed link, never these
  // parameters: a guessed order number still shows nothing.
  const target = new URL(`${base}/donate/thank-you`);
  target.searchParams.set("status", pageStatus);
  if (record) {
    target.searchParams.set("order", record.orderId);
    target.searchParams.set("token", await donationResultToken(record.orderId));
  }

  console.log(
    JSON.stringify({
      level: pageStatus === "success" ? "info" : "warn",
      msg: "donation.response",
      status: data.order_status ?? "unknown",
      pageStatus,
      orderId: data.order_id ?? null,
      amount: data.amount ?? null,
      trackingId: data.tracking_id ?? null,
      mode: config.mode,
    }),
  );

  return NextResponse.redirect(target.toString(), 303);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get("encResp")) return POST(request);
  return NextResponse.redirect(`${url.origin}/donate`, 303);
}
