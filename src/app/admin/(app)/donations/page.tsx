import Link from "next/link";
import Icon from "@/components/site/Icon";
import { allDonations, DONATION_STATUSES, filterDonations, istDate, totalsFor, type Donation } from "@/lib/donations";
import { formatWhen } from "@/lib/cms/format";

export const dynamic = "force-dynamic";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const STATUS_TONE: Record<string, string> = {
  success: "bg-[#e6f5ec] text-[#1f6b4a]",
  pending: "bg-[#fff7e3] text-[#6f4b07]",
  failed: "bg-[#fff0e5] text-[#8a3d12]",
  cancelled: "bg-[#eef1f6] text-[#40506b]",
  refunded: "bg-[#e5f2ff] text-[#254a91]",
};

const labelOf = (value: string) => DONATION_STATUSES.find((s) => s.value === value)?.label ?? value;

export default async function AdminDonationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; from?: string; to?: string }>;
}) {
  const sp = await searchParams;
  const query = (sp.q ?? "").slice(0, 80);
  const status = (DONATION_STATUSES.find((s) => s.value === sp.status)?.value ?? "all") as
    | Donation["status"]
    | "all";
  const from = /^\d{4}-\d{2}-\d{2}$/.test(sp.from ?? "") ? sp.from! : "";
  const to = /^\d{4}-\d{2}-\d{2}$/.test(sp.to ?? "") ? sp.to! : "";

  const records = await allDonations();
  const totals = totalsFor(records);
  const shown = filterDonations(records, { query, status, from, to });
  const exportHref = `/api/admin/donations/export?${new URLSearchParams({ q: query, status, from, to }).toString()}`;
  const filtered = Boolean(query || status !== "all" || from || to);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Donations</p>
          <h1 className="display mt-1 text-[clamp(1.5rem,1.2rem+1vw,2rem)]">The donation register</h1>
          <p className="mt-1 text-sm text-body">
            Every payment the website sends to CCAvenue is recorded here with the status the gateway reports.
          </p>
        </div>
        <a
          href={exportHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
        >
          <Icon name="arrow" size={15} /> Download CSV
        </a>
      </header>

      <section aria-label="Totals" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Received, all time", value: inr(totals.received), note: `${totals.receivedCount} paid gifts` },
          { label: "This month", value: inr(totals.month), note: `${totals.monthCount} gifts` },
          { label: "Today", value: inr(totals.today), note: `${totals.todayCount} gifts` },
          {
            label: "Awaiting payment",
            value: String(totals.awaitingCount),
            note: `${totals.failedCount} failed or cancelled`,
          },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">{card.label}</p>
            <p className="tnum mt-1.5 text-[1.35rem] font-semibold tracking-tight text-ink">{card.value}</p>
            <p className="mt-0.5 text-xs text-muted">{card.note}</p>
          </div>
        ))}
      </section>

      <form className="rounded-2xl border border-line bg-surface p-4" action="/admin/donations" method="get">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:items-end">
          <label className="block">
            <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">Search</span>
            <input
              name="q"
              defaultValue={query}
              placeholder="Name, email, phone, PAN, donation no., transaction id"
              className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink placeholder:text-muted focus:outline focus:outline-2 focus:outline-royal"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">Status</span>
            <select
              name="status"
              defaultValue={status}
              className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink focus:outline focus:outline-2 focus:outline-royal"
            >
              <option value="all">All statuses</option>
              {DONATION_STATUSES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">From</span>
            <input
              type="date"
              name="from"
              defaultValue={from}
              className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink focus:outline focus:outline-2 focus:outline-royal"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">To</span>
            <input
              type="date"
              name="to"
              defaultValue={to}
              className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink focus:outline focus:outline-2 focus:outline-royal"
            />
          </label>
          <div className="flex gap-2">
            <button
              type="submit"
              className="min-h-11 flex-1 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal lg:flex-none"
            >
              Show
            </button>
            {filtered && (
              <Link
                href="/admin/donations"
                className="inline-flex min-h-11 items-center rounded-xl border border-line px-3 text-sm text-body hover:border-royal hover:text-royal"
              >
                Clear
              </Link>
            )}
          </div>
        </div>
      </form>

      <p className="text-sm text-muted" aria-live="polite">
        {shown.length} of {records.length} {records.length === 1 ? "donation" : "donations"}
        {filtered ? " match this filter" : ""}.
      </p>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="text-sm font-semibold text-ink">
            {records.length === 0 ? "No donations yet." : "Nothing matches this filter."}
          </p>
          <p className="mt-1 text-sm text-body">
            {records.length === 0
              ? "The first gift made through the website will appear here the moment the donor reaches the payment page."
              : "Try a shorter search, another status or a wider date range."}
          </p>
        </div>
      ) : (
        <>
          {/* Phone: one card per donation. */}
          <ul className="space-y-3 md:hidden">
            {shown.map((record) => (
              <li key={record.orderId} className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{record.name}</p>
                    <p className="tnum text-xs text-muted">
                      #{record.number} · {record.orderId}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ${STATUS_TONE[record.status]}`}>
                    {labelOf(record.status)}
                  </span>
                </div>
                <p className="mt-2 truncate text-xs text-body">{record.cause}</p>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <span className="tnum text-base font-semibold text-ink">{inr(record.amount)}</span>
                  <span className="text-xs text-muted">{formatWhen(record.initiatedAt)}</span>
                </div>
                <Link
                  href={`/admin/donations/${record.number}`}
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-royal"
                >
                  Open the record
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop: the register itself. */}
          <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface md:block">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Donations recorded from the website</caption>
              <thead>
                <tr className="border-b border-line bg-paper text-left">
                  {["Donation #", "Donor", "Purpose", "Amount", "Made on", "Status", ""].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-4 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted ${
                        heading === "Amount" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.map((record) => (
                  <tr key={record.orderId} className="border-b border-line last:border-0 hover:bg-paper/70">
                    <td className="tnum px-4 py-3 align-top text-ink">
                      <span className="font-semibold">{record.number}</span>
                      <span className="block text-xs text-muted">{record.orderId}</span>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span className="font-medium text-ink">{record.name}</span>
                      <span className="block text-xs text-muted">{record.email}</span>
                    </td>
                    <td className="max-w-[16rem] px-4 py-3 align-top text-body">
                      <span className="block truncate">{record.cause}</span>
                      <span className="block truncate text-xs text-muted">{record.scheme}</span>
                    </td>
                    <td className="tnum px-4 py-3 text-right align-top font-semibold text-ink">{inr(record.amount)}</td>
                    <td className="px-4 py-3 align-top text-xs text-body">
                      {formatWhen(record.initiatedAt)}
                      <span className="block text-muted">{istDate(record.initiatedAt)}</span>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span className={`inline-block rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ${STATUS_TONE[record.status]}`}>
                        {labelOf(record.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right align-top">
                      <Link
                        href={`/admin/donations/${record.number}`}
                        className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-royal hover:underline"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
