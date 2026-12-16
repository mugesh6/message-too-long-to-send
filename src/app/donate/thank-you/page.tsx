import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { ORG } from "@/content/site";
import { findDonation, istDate, maskPan } from "@/lib/donations";
import { donationResultTokenMatches } from "@/lib/donation-token";
import { formatWhen } from "@/lib/cms/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your donation — Anandam Trust",
  robots: { index: false, follow: false },
};

const COPY = {
  success: {
    icon: "check" as const,
    accent: "#1f6b4a",
    tint: "#e6f5ec",
    title: "Thank you — your gift is in.",
    body: "The payment reached the Trust. An 80G receipt will be emailed to you within three working days, with the initiative you chose printed on it.",
  },
  failure: {
    icon: "shield" as const,
    accent: "#b8541a",
    tint: "#fff0e5",
    title: "That payment did not go through.",
    body: "The bank declined the payment or the page timed out, so nothing has been charged to you. You can try again, or call the office with the reference below and they will check with the bank before you retry.",
  },
  cancelled: {
    icon: "arrow" as const,
    accent: "#254a91",
    tint: "#e5f2ff",
    title: "Nothing was charged.",
    body: "You closed the payment page before confirming. Your choice of cause and amount is still on the donation page whenever you are ready.",
  },
  unknown: {
    icon: "clock" as const,
    accent: "#6f4b07",
    tint: "#fff7e3",
    title: "We could not confirm this payment yet.",
    body: "The bank has not sent a final status. Please do not pay again — call the donations desk with the reference below and the office will check the settlement before you do anything else.",
  },
};

const ALLOWED = ["success", "failure", "cancelled", "unknown"] as const;
type Status = (typeof ALLOWED)[number];

const KEY_OF: Record<string, Status> = {
  success: "success",
  failed: "failure",
  cancelled: "cancelled",
  pending: "unknown",
  refunded: "cancelled",
};

export default async function DonationResultPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; order?: string; token?: string }>;
}) {
  const sp = await searchParams;
  const order = (sp.order ?? "").slice(0, 40);

  // The record is only shown to whoever followed the signed link the payment route
  // issued: order numbers run in sequence, so the query string alone proves nothing.
  const signed = order ? await donationResultTokenMatches(order, sp.token) : false;
  const record = signed ? await findDonation(order) : null;

  // The register decides what this page says. Without a verified record it falls
  // back to "unknown" — never to a status typed into the URL — so ?status=success
  // cannot produce a receipt for a payment that was not accepted.
  const status: Status = record ? (KEY_OF[record.status] ?? "unknown") : "unknown";
  const copy = COPY[status];

  const amount = record?.amount ?? 0;
  const amountLabel = Number.isFinite(amount) && amount > 0 ? `₹${amount.toLocaleString("en-IN")}` : "";
  const reason = record?.gateway.failureMessage || record?.gateway.statusMessage || "";
  const reference = record?.orderId ?? "";

  return (
    <div className="bg-paper">
      <div className="shell max-w-3xl py-14 lg:py-20">
        <div className="overflow-hidden rounded-[16px] border border-line bg-surface shadow-soft">
          <div className="flex items-start gap-4 p-6 sm:p-8" style={{ background: copy.tint }}>
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white"
              style={{ color: copy.accent }}
              aria-hidden="true"
            >
              <Icon name={copy.icon} size={22} />
            </span>
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em]" style={{ color: copy.accent }}>
                Donations desk
              </p>
              <h1 className="display mt-2 text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)]">{copy.title}</h1>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{copy.body}</p>
              {status === "failure" && reason && (
                <p className="mt-3 rounded-xl bg-white/70 px-3.5 py-2.5 text-sm leading-relaxed text-[#7a3210]">
                  <strong className="font-semibold">What the bank said: </strong>
                  {reason}
                </p>
              )}
            </div>
          </div>

          {(reference || amountLabel || record) && (
            <dl className="divide-y divide-line border-t border-line">
              {record && <Row label="Donation number">{record.number}</Row>}
              {(record?.cause) && <Row label="Donation purpose">{record.cause}</Row>}
              {record?.scheme && <Row label="What it funds">{record.scheme}</Row>}
              {amountLabel && <Row label="Amount">{amountLabel}</Row>}
              {record?.gateway.trackingId && (
                <Row label="Transaction ID">
                  <span className="tnum break-all font-semibold">{record.gateway.trackingId}</span>
                </Row>
              )}
              {record?.gateway.paymentMode && <Row label="Paid by">{record.gateway.paymentMode}</Row>}
              {record?.pan && <Row label="PAN">{maskPan(record.pan)}</Row>}
              {record && (
                <Row label="Made on">
                  <span className="tnum">
                    {formatWhen(record.completedAt ?? record.initiatedAt)} IST ({istDate(record.completedAt ?? record.initiatedAt)})
                  </span>
                </Row>
              )}
              {reference && (
                <Row label="Reference">
                  <span className="tnum break-all font-semibold">{reference}</span>
                </Row>
              )}
              {!record && <Row label="Amount">—</Row>}
            </dl>
          )}

          <div className="border-t border-line p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={status === "success" ? "/impact" : "/donate"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                {status === "success" ? "See what the gift does" : "Try the payment again"} <Icon name="arrow" size={16} />
              </Link>
              <a
                href={`tel:+91${ORG.contacts.donations[0].phone.replace(/\D/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <Icon name="phone" size={16} /> {ORG.contacts.donations[0].phone}
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              This page reports the status the payment gateway returned for the transaction. If it disagrees with your bank
              statement, the bank&apos;s record is the one the office will act on — call{" "}
              {ORG.contacts.donations[0].phone} or write to{" "}
              <a className="font-semibold text-royal underline underline-offset-4" href={`mailto:${ORG.email}`}>
                {ORG.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { href: "/impact", label: "See what the gifts do", icon: "spark" as const },
            { href: "/volunteer", label: "Volunteer a skill", icon: "users" as const },
            { href: "/stories", label: "Read the stories", icon: "quote" as const },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink hover:border-royal hover:text-royal"
            >
              <Icon name={l.icon} size={15} /> {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 py-4 sm:px-8">
      <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="text-[0.95rem] text-ink">{children}</dd>
    </div>
  );
}
