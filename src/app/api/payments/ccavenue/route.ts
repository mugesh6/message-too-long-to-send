import { NextResponse } from "next/server";
import { ccaConfig, checkoutUrl, encrypt, orderFields } from "@/lib/ccavenue";
import { MAX_DONATION, MIN_DONATION } from "@/content/donation";
import { getDonationCauses } from "@/lib/cms/public";
import { createDonation } from "@/lib/donations";

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const PHONE = /^[0-9]{10}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const PIN = /^[0-9]{6}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function originOf(request: Request) {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : "";
}

import { isDemo, DEMO_PAYMENT_MESSAGE } from "@/lib/site-mode";

export async function POST(request: Request) {
  if (isDemo()) {
    return NextResponse.json({ demo: true, message: DEMO_PAYMENT_MESSAGE }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "The request could not be read." }, { status: 400 });
  }

  // The amount table the donor saw comes from the dashboard, so it is read
  // server-side for every request rather than trusted from the browser.
  const causeSlug = str(body.cause, 64);
  const causes = await getDonationCauses();
  const cause = causes.find((c) => c.slug === causeSlug);
  if (!cause) {
    return NextResponse.json({ message: "Please choose a cause." }, { status: 422 });
  }

  const schemeId = str(body.scheme, 64);
  const scheme = cause.schemes.find((s) => s.id === schemeId);
  if (!scheme) {
    return NextResponse.json({ message: "Please choose what your gift funds." }, { status: 422 });
  }

  // A fixed scheme amount is always taken from the server-side table, never the browser.
  const amount = scheme.amount ?? Math.round(Number(body.amount));
  if (!Number.isFinite(amount) || amount < MIN_DONATION || amount > MAX_DONATION) {
    return NextResponse.json(
      { message: `Please enter an amount between ₹${MIN_DONATION} and ₹${MAX_DONATION.toLocaleString("en-IN")}.` },
      { status: 422 },
    );
  }

  const name = str(body.name, 120);
  const email = str(body.email, 160);
  const phone = str(body.phone, 20).replace(/[\s-]/g, "").replace(/^\+?91/, "");
  const pincode = str(body.pincode, 10);
  const pan = str(body.pan, 10).toUpperCase();
  const occasionDate = str(body.occasionDate, 10);

  if (name.length < 2) return NextResponse.json({ message: "Please give the name for the receipt." }, { status: 422 });
  if (!EMAIL.test(email)) return NextResponse.json({ message: "A valid email is needed for the receipt." }, { status: 422 });
  if (!PHONE.test(phone)) return NextResponse.json({ message: "Please give a 10-digit mobile number." }, { status: 422 });
  if (pincode && !PIN.test(pincode)) return NextResponse.json({ message: "PIN code should be 6 digits." }, { status: 422 });
  // The 80G receipt cannot be issued without it, so it is required here as well as in the form.
  if (!PAN.test(pan)) return NextResponse.json({ message: "A valid PAN is required (e.g. ABCDE1234F)." }, { status: 422 });
  if (occasionDate && !DATE.test(occasionDate)) {
    return NextResponse.json({ message: "The occasion date should look like 2026-12-12." }, { status: 422 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ message: "Please accept the donation terms to continue." }, { status: 422 });
  }

  const config = ccaConfig();
  if (!config) {
    return NextResponse.json(
      {
        message:
          "Online payment is not switched on yet. Please call the donations desk on 94449 53268 and the office will complete this gift.",
      },
      { status: 503 },
    );
  }

  const record = await createDonation({
    amount,
    cause: cause.deskName,
    scheme: scheme.title,
    note: str(body.note, 200),
    name,
    email,
    phone,
    address: str(body.address, 200),
    city: str(body.city, 80),
    state: str(body.state, 80),
    pincode,
    pan,
    occasionDate,
  });

  const order = {
    orderId: record.orderId,
    amount: record.amount,
    cause: record.cause,
    scheme: record.scheme,
    name: record.name,
    email: record.email,
    phone: record.phone,
    address: record.address,
    city: record.city,
    state: record.state,
    pincode: record.pincode,
    pan: record.pan,
    note: record.note,
  };

  const encRequest = encrypt(orderFields(config, order, originOf(request)), config.workingKey);

  console.log(
    JSON.stringify({
      level: "info",
      msg: "donation.initiated",
      donation: record.number,
      orderId: record.orderId,
      amount: record.amount,
      cause: record.cause,
      scheme: record.scheme,
      mode: config.mode,
    }),
  );

  return NextResponse.json(
    {
      ok: true,
      donation: record.number,
      orderId: record.orderId,
      amount: record.amount,
      action: checkoutUrl(config.mode),
      fields: { encRequest, access_code: config.accessCode },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
