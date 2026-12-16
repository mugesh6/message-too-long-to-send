import { NextResponse } from "next/server";
import { isDemo } from "@/lib/site-mode";

const toCancelled = (request: Request) => {
  const base = new URL(request.url).origin;
  if (isDemo()) return NextResponse.redirect(`${base}/donate?payment=demo`, 303);
  return NextResponse.redirect(`${base}/donate/thank-you?status=cancelled`, 303);
};

export const GET = toCancelled;
export const POST = toCancelled;
