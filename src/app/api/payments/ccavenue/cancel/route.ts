import { NextResponse } from "next/server";
import { isDemo } from "@/lib/site-mode";
import { applyGatewayResult } from "@/lib/donations";
import { donationResultToken } from "@/lib/donation-token";

const orderOf = (request: Request) => new URL(request.url).searchParams.get("order")?.slice(0, 40) ?? "";

const toCancelled = async (request: Request) => {
  const base = new URL(request.url).origin;
  if (isDemo()) return NextResponse.redirect(`${base}/donate?payment=demo`, 303);

  const order = orderOf(request);
  if (order) {
    await applyGatewayResult(order, {
      status: "cancelled",
      note: "Donor closed the payment page before paying",
    });
  }
  const target = new URL(`${base}/donate/thank-you`);
  target.searchParams.set("status", "cancelled");
  if (order) {
    target.searchParams.set("order", order);
    target.searchParams.set("token", await donationResultToken(order));
  }
  return NextResponse.redirect(target.toString(), 303);
};

export const GET = toCancelled;
export const POST = toCancelled;
