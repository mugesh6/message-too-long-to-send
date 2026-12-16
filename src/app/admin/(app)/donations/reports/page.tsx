import Link from "next/link";
import PrintButton from "@/components/admin/PrintButton";
import { allDonations, istDate, reportByPeriod } from "@/lib/donations";

export const dynamic = "force-dynamic";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

function Table({ rows, unit }: { rows: ReturnType<typeof reportByPeriod>; unit: "month" | "year" }) {
  if (!rows.length) {
    return (
      <p className="rounded-2xl border border-dashed border-line bg-surface px-4 py-8 text-center text-sm text-muted">
        No donations recorded yet. The first paid gift appears here.
      </p>
    );
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead className="bg-paper text-[0.7rem] uppercase tracking-[0.1em] text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              {unit === "month" ? "Month" : "Year"}
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Paid gifts
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Received
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Awaiting
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Unpaid
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              Register
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-t border-line">
              <th scope="row" className="px-4 py-3 font-medium text-ink">
                {row.label}
              </th>
              <td className="tnum px-4 py-3 text-right text-body">{row.count}</td>
              <td className="tnum px-4 py-3 text-right font-semibold text-ink">{inr(row.received)}</td>
              <td className="tnum px-4 py-3 text-right text-body">{row.awaiting || "—"}</td>
              <td className="tnum px-4 py-3 text-right text-body">{row.failed || "—"}</td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/admin/donations?from=${unit === "month" ? `${row.key}-01` : `${row.key}-01-01`}&to=${
                    unit === "month" ? `${row.key}-31` : `${row.key}-12-31`
                  }`}
                  className="text-xs font-semibold text-royal underline decoration-royal/30 underline-offset-2 hover:decoration-royal"
                >
                  Open
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function DonationReportsPage() {
  const records = await allDonations();
  const months = reportByPeriod(records, "month");
  const years = reportByPeriod(records, "year");
  const paid = records.filter((record) => record.status === "success");
  const largest = paid.reduce((max, record) => Math.max(max, record.amount), 0);
  const thisYear = years.find((row) => row.key === istDate(new Date().toISOString()).slice(0, 4));

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Donations</p>
          <h1 className="display mt-1 text-[clamp(1.5rem,1.2rem+1vw,2rem)]">Monthly and yearly report</h1>
          <p className="mt-1 max-w-2xl text-sm text-body">
            Confirmed payments only. Dates follow Indian Standard Time, so a gift made after midnight on the 1st counts in
            that month. Print this page for the trustees&rsquo; meeting or download the register as CSV.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PrintButton className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-royal hover:text-royal" />
          <Link
            href="/admin/donations"
            className="inline-flex min-h-11 items-center rounded-full bg-royal px-4 text-sm font-semibold text-white transition-colors hover:bg-royal-deep"
          >
            The register
          </Link>
        </div>
      </header>

      <section aria-label="Summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Received, all time", value: inr(paid.reduce((sum, r) => sum + r.amount, 0)), note: `${paid.length} paid gifts` },
          { label: "This calendar year", value: inr(thisYear?.received ?? 0), note: `${thisYear?.count ?? 0} gifts` },
          { label: "Average gift", value: inr(paid.length ? Math.round(paid.reduce((s, r) => s + r.amount, 0) / paid.length) : 0), note: "across paid gifts" },
          { label: "Largest gift", value: inr(largest), note: "single payment" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs text-muted">{card.label}</p>
            <p className="tnum mt-1 text-xl font-semibold text-ink">{card.value}</p>
            <p className="mt-1 text-[0.7rem] text-muted">{card.note}</p>
          </div>
        ))}
      </section>

      <section aria-label="By month" className="space-y-3">
        <h2 className="font-serif text-lg font-semibold text-ink">By month</h2>
        <Table rows={months} unit="month" />
      </section>

      <section aria-label="By year" className="space-y-3">
        <h2 className="font-serif text-lg font-semibold text-ink">By year</h2>
        <Table rows={years} unit="year" />
      </section>
    </div>
  );
}
