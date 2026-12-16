import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { NewsletterForm } from "@/components/site/Forms";
import { newsletters } from "@/content/stories";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Newsletters — the monthly letter",
  description:
    "Past issues of Anandam Trust's monthly letter: programme updates, kitchen costs, exam results and what the goshala needs next.",
  alternates: { canonical: "/newsletters" },
};

export default function NewslettersPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsletters"
        title={<>One letter a month. Real numbers.</>}
        intro="Written by the office, not an agency. What the kitchen spent, what the clinic treated, which child passed, what the goshala needs before the rains."
        breadcrumbs={[{ label: "Newsletters" }]}
        tint="#fff0e5"
        accent="#a0480f"
      />

      <div className="shell grid gap-10 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[16px] bg-ink p-7 text-white">
            <Eyebrow tone="light">Subscribe</Eyebrow>
            <h2 className="display mt-3 text-2xl text-white">Join the list.</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#e4ebf5]">
              Roughly 900 words, once a month, with the unglamorous details. No fundraising pressure and no sharing of
              your address.
            </p>
            <div className="mt-5">
              <NewsletterForm compact />
            </div>
          </div>

          <div className="mt-4 rounded-[16px] border border-line bg-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Printed copies</h2>
            <p className="mt-1 text-xs leading-relaxed text-body">
              The letter is printed in a small run for donors without email. Ask the office to post one, or collect it
              at the campus.
            </p>
            <a
              href={`mailto:${ORG.email}?subject=${encodeURIComponent("Please post the printed newsletter")}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-ink"
            >
              <Icon name="mail" size={15} /> Request by post
            </a>
          </div>

          <div className="mt-4">
            <Note>
              Issues below are listed with their summaries. Full PDFs are sent on request from the office while the
              archive is digitised — there is no download button that leads nowhere.
            </Note>
          </div>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Archive</h2>
          <div className="mt-4 divide-y divide-line rounded-[16px] border border-line bg-surface">
            {newsletters.map((n, i) => (
              <article key={n.slug} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                    {n.issue} <span className="h-1 w-1 rounded-full bg-muted" /> <span className="text-muted">{n.date}</span>
                  </p>
                  {i === 0 && (
                    <span className="rounded-full bg-mint px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#1f6b4a]">
                      Latest
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">{n.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">{n.summary}</p>
                <ul className="mt-3 space-y-1.5">
                  {n.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-xs text-body">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${ORG.email}?subject=${encodeURIComponent(`Newsletter ${n.issue} — ${n.title}`)}&body=${encodeURIComponent("Please send me the PDF of this issue.")}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink hover:bg-paper"
                >
                  <Icon name="mail" size={13} /> Request the PDF
                </a>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            Looking for programme updates instead? <Link href="/news" className="underline">Read the newsroom</Link>.
          </p>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
