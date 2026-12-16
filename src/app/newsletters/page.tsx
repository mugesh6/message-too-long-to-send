import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { NewsletterForm } from "@/components/site/Forms";
import { getNewsletters, getSiteConfig } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Newsletters — the Anandam letter",
  description:
    "Editions of Anandam Trust's newsletter, listed by publication period: programme updates, kitchen costs, exam results and what the goshala needs next.",
  alternates: { canonical: "/newsletters" },
};

export default async function NewslettersPage() {
  const [newsletters, site] = await Promise.all([getNewsletters(), getSiteConfig()]);
  const editions = [...newsletters].sort((a, b) => {
    const left = a.sortDate ?? a.date ?? "";
    const right = b.sortDate ?? b.date ?? "";
    return right.localeCompare(left);
  });
  return (
    <>
      <PageHero
        eyebrow="Newsletters"
        title={<>The letter, by season. Real numbers.</>}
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
              Roughly 900 words a few times a year, with the unglamorous details. No fundraising pressure and no sharing
              of your address.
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
              href={`mailto:${site.email}?subject=${encodeURIComponent("Please post the printed newsletter")}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-ink"
            >
              <Icon name="mail" size={15} /> Request by post
            </a>
          </div>

          <div className="mt-4">
            <Note>
              Editions are listed by their publication period, newest first. Read the Newsletter opens that edition&rsquo;s
              PDF in a new tab.
            </Note>
          </div>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Archive</h2>
          <div className="mt-4 divide-y divide-line rounded-[16px] border border-line bg-surface">
            {editions.map((n, i) => {
              const period = n.period || n.date || n.title || "";
              const link = n.url || n.pdf || "";
              return (
                <article key={n.slug} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                      <Icon name="book" size={13} /> Newsletter
                    </p>
                    {i === 0 && (
                      <span className="rounded-full bg-mint px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#1f6b4a]">
                        Latest Edition
                      </span>
                    )}
                  </div>
                  <h3 className="display mt-2 text-xl text-ink sm:text-[1.35rem]">{period}</h3>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-body">{n.summary}</p>
                  {n.highlights && n.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {n.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-xs text-body">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read the newsletter for ${period} (opens in a new tab)`}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep active:bg-paper"
                    >
                      <Icon name="book" size={13} /> Read the Newsletter
                      <Icon name="arrow" size={13} className="text-muted" />
                    </a>
                  ) : (
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(`Newsletter ${period}`)}&body=${encodeURIComponent("Please send me this edition of the newsletter.")}`}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep active:bg-paper"
                    >
                      <Icon name="mail" size={13} /> Request by email
                    </a>
                  )}
                </article>
              );
            })}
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
