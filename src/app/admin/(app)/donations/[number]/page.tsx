import Link from "next/link";
import { notFound } from "next/navigation";
import DonationRecordForm from "@/components/admin/DonationRecordForm";
import PrintButton from "@/components/admin/PrintButton";
import { currentUser } from "@/lib/cms/auth";
import { formatWhen } from "@/lib/cms/format";
import { DONATION_STATUSES, findDonationByNumber } from "@/lib/donations";

export const dynamic = "force-dynamic";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;
const labelOf = (value: string) => DONATION_STATUSES.find((s) => s.value === value)?.label ?? value;

const TONE: Record<string, string> = {
  success: "bg-[#e6f5ec] text-[#1f6b4a]",
  pending: "bg-[#fff7e3] text-[#6f4b07]",
  failed: "bg-[#fff0e5] text-[#8a3d12]",
  cancelled: "bg-[#eef1f6] text-[#40506b]",
  refunded: "bg-[#e5f2ff] text-[#254a91]",
};

export default async function DonationDetailPage({ params }: { params: Promise<{ number: string }> }) {
  const number = Number((await params).number);
  if (!Number.isInteger(number) || number <= 0) notFound();

  const record = await findDonationByNumber(number);
  if (!record) notFound();

  const user = await currentUser();
  const address = [record.address, record.city, record.state, record.pincode].filter(Boolean).join(", ");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/donations" className="text-sm font-semibold text-royal hover:underline">
            ← Back to the register
          </Link>
          <h1 className="display mt-1 text-[clamp(1.4rem,1.2rem+0.9vw,1.9rem)]">Donation #{record.number}</h1>
          <p className="tnum mt-0.5 text-sm text-muted">Order {record.orderId}</p>
        </div>
        <div className="flex items-center gap-3 print:hidden">
          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${TONE[record.status]}`}>
            {labelOf(record.status)}
          </span>
          <PrintButton className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-line/40" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
        <section className="overflow-hidden rounded-2xl border border-line bg-surface" aria-label="Donation details">
          <h2 className="border-b border-line px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted sm:px-6">
            Details of the donation
          </h2>
          <dl className="divide-y divide-line">
            <Row label="Donation #">{record.number}</Row>
            <Row label="Name">{record.name}</Row>
            <Row label="Email">
              <a className="text-royal underline underline-offset-4" href={`mailto:${record.email}`}>
                {record.email}
              </a>
            </Row>
            <Row label="Phone number">
              <a className="tnum text-royal underline underline-offset-4" href={`tel:+91${record.phone}`}>
                {record.phone}
              </a>
            </Row>
            <Row label="Address">{address || <span className="text-muted">Not given</span>}</Row>
            <Row label="PAN">
              <span className="tnum font-semibold">{record.pan || <span className="text-muted">Missing</span>}</span>
            </Row>
            <Row label="Donation purpose">{record.cause}</Row>
            <Row label="What it funds">{record.scheme}</Row>
            {record.note && <Row label="Note from the donor">{record.note}</Row>}
            <Row label="Paid amount">
              <span className="tnum text-base font-semibold">{inr(record.amount)}</span>
            </Row>
            <Row label="Event/occasion date">
              <span className="tnum">{record.occasionDate || <span className="text-muted">—</span>}</span>
            </Row>
            <Row label="Donation made on">
              <span className="tnum">{formatWhen(record.initiatedAt)}</span>
            </Row>
            <Row label="Transaction ID">
              <span className="tnum break-all">{record.gateway.trackingId || <span className="text-muted">—</span>}</span>
            </Row>
            <Row label="Bank reference">
              <span className="tnum break-all">{record.gateway.bankRefNo || <span className="text-muted">—</span>}</span>
            </Row>
            <Row label="Payment mode">{record.gateway.paymentMode || <span className="text-muted">—</span>}</Row>
            <Row label="Receipt name (80G)">
              <span className="tnum">{record.receiptNo || <span className="text-muted">Not issued</span>}</span>
            </Row>
            <Row label="Payment status">
              <span className={`inline-block rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${TONE[record.status]}`}>
                {labelOf(record.status)}
              </span>
            </Row>
            {record.gateway.statusMessage && <Row label="Gateway message">{record.gateway.statusMessage}</Row>}
            {record.gateway.failureMessage && (
              <Row label="Failure reason">
                <span className="text-[#8a3d12]">{record.gateway.failureMessage}</span>
              </Row>
            )}
          </dl>
        </section>

        <div className="space-y-6 print:hidden">
          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5" aria-label="Change payment status">
            <h2 className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Change payment status
            </h2>
            <DonationRecordForm
              number={record.number}
              status={record.status}
              receiptNo={record.receiptNo}
              canEdit={Boolean(user)}
            />
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5" aria-label="History">
            <h2 className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">History</h2>
            <ol className="space-y-3">
              {[...record.history].reverse().map((event, index) => (
                <li key={`${event.at}-${index}`} className="border-l-2 border-line pl-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink">{labelOf(event.to)}</p>
                  <p className="text-xs text-body">{event.note}</p>
                  <p className="tnum mt-0.5 text-[0.7rem] text-muted">
                    {formatWhen(event.at)} · {event.by}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:px-6">
      <dt className="text-[0.78rem] font-semibold text-ink">{label}</dt>
      <dd className="min-w-0 break-words text-sm text-body">{children}</dd>
    </div>
  );
}
