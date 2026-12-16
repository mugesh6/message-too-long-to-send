import Link from "next/link";
import { schemas } from "@/lib/cms/schema";
import { COLLECTIONS, readDoc } from "@/lib/cms/store";
import { allDonations, totalsFor } from "@/lib/donations";
import { formatWhen } from "@/lib/cms/format";

export const dynamic = "force-dynamic";

const order = ["hero", "initiatives", "gallery", "news", "newsletters", "stats", "trustees", "site"];

export default async function AdminHome() {
  const docs = await Promise.all(
    COLLECTIONS.map(async (name) => ({ name, doc: await readDoc(name) }))
  );
  const byName = new Map(docs.map((entry) => [entry.name, entry.doc]));
  const totals = totalsFor(await allDonations());

  const rows = order
    .map((name) => schemas[name])
    .filter(Boolean)
    .map((schema) => {
      const doc = byName.get(schema.name as (typeof COLLECTIONS)[number]);
      const state = doc?.draft
        ? { label: "Draft waiting", tone: "bg-peach text-ink" }
        : doc?.published
          ? { label: "Published", tone: "bg-mint text-ink" }
          : { label: "Original text", tone: "bg-line/50 text-ink" };
      return { schema, doc, state };
    });

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-ink">What would you like to change?</h1>
      <p className="mt-1 text-sm text-muted">
        Every edit is saved as a draft first. Press Publish when it looks right and the website changes straight away.
      </p>

      <Link
        href="/admin/donations"
        className="group mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-ink p-4 text-white transition hover:border-royal sm:p-5"
      >
        <div>
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white">Donations</p>
          <p className="mt-1 font-serif text-lg font-semibold group-hover:text-peach">The donation register</p>
          <p className="mt-0.5 text-sm text-white">
            {totals.todayCount} today · {totals.monthCount} this month · {totals.awaitingCount} awaiting payment
          </p>
        </div>
        <div className="text-right">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white">Received this month</p>
          <p className="tnum text-xl font-semibold">₹{totals.month.toLocaleString("en-IN")}</p>
        </div>
      </Link>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {rows.map(({ schema, doc, state }) => (
          <Link
            key={schema.name}
            href={`/admin/${schema.name}`}
            className="group rounded-2xl border border-line bg-surface p-4 transition hover:border-royal"
          >
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold ${state.tone}`}>
              {state.label}
            </span>
            <h2 className="mt-2 font-serif text-lg font-semibold text-ink group-hover:text-royal">{schema.title}</h2>
            <p className="mt-1 text-sm text-muted">{schema.description}</p>
            {doc?.publishedAt && (
              <p className="mt-2 text-xs text-muted">Published {formatWhen(doc.publishedAt)}</p>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-sky/60 p-4 text-sm text-body">
        <p className="font-semibold text-ink">Before you publish</p>
        <p className="mt-1">
          Use Preview to see the draft on the real page. If you make a mistake, Discard draft puts back what is
          currently live — nothing is lost from the published website until you press Publish.
        </p>
      </div>
    </div>
  );
}
