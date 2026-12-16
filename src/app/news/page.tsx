import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { ArrowLink, CtaBand, Eyebrow, PageHero } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { getNews } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "News — updates from the campus",
  description:
    "Programme updates, fundraising appeals, events and reports from Anandam Trust, Ambattur, Chennai.",
  alternates: { canonical: "/news" },
};

const cats = ["All", "Programmes", "Fundraising", "Events", "Reports"] as const;

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const news = await getNews();
  const { category } = await searchParams;
  const active = cats.find((c) => c.toLowerCase() === (category ?? "").toLowerCase()) ?? "All";
  const items = active === "All" ? news : news.filter((n) => n.category === active);
  const [lead, ...rest] = items;

  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title={<>What the campus is up to.</>}
        intro="Short programme updates, appeals and reports from the office. Written for donors who want specifics, not slogans."
        breadcrumbs={[{ label: "News" }]}
        tint="#e6f5ec"
        accent="#1f6b4a"
      />

      <section className="shell py-12 lg:py-16">
        <div className="flex flex-wrap gap-2" aria-label="Filter news by category">
          {cats.map((c) => (
            <Link
              key={c}
              href={c === "All" ? "/news" : `/news?category=${c}`}
              aria-current={active === c ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === c ? "border-ink bg-ink text-white" : "border-line bg-surface text-body hover:border-royal/50"
              }`}
            >
              {c}
            </Link>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-[16px] border border-dashed border-line bg-surface p-12 text-center">
            <h2 className="text-lg font-semibold text-ink">Nothing filed under {active} yet.</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-body">
              New items are added as each programme reports. Try all updates, or ask the office for the latest directly.
            </p>
            <Link href="/news" className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
              All updates
            </Link>
          </div>
        ) : (
          <>
            <Reveal className="mt-10">
              <article className="grid gap-0 overflow-hidden rounded-[16px] border border-line bg-surface lg:grid-cols-2">
                <Link href={`/news/${lead.slug}`} className="group block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={lead.image}
                    alt={lead.imageAlt}
                    width={900}
                    height={640}
                    className="h-full min-h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col justify-center p-6 sm:p-10">
                  <p className="flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {lead.category}
                    <span className="h-1 w-1 rounded-full bg-muted" />
                    <span className="text-muted">
                      {new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </p>
                  <h2 className="display mt-4 text-[clamp(1.7rem,1.3rem+1.8vw,2.5rem)]">
                    <Link href={`/news/${lead.slug}`} className="hover:text-royal">
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[1rem] leading-relaxed text-body">{lead.excerpt}</p>
                  <ArrowLink href={`/news/${lead.slug}`} className="mt-6">
                    Read the update
                  </ArrowLink>
                </div>
              </article>
            </Reveal>

            <div className="mt-6 grid gap-4">
              {rest.map((n, i) => (
                <Reveal key={n.slug} delay={i * 50}>
                  <article className="grid gap-5 rounded-[16px] border border-line bg-surface p-5 transition-colors hover:bg-paper sm:grid-cols-[180px_1fr]">
                    <Link href={`/news/${n.slug}`} className="overflow-hidden rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={n.image} alt={n.imageAlt} width={360} height={260} loading="lazy" className="h-full w-full object-cover sm:aspect-[4/3]" />
                    </Link>
                    <div className="flex flex-col justify-center">
                      <p className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                        {n.category} ·{" "}
                        <span className="text-muted">
                          {new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </p>
                      <h2 className="mt-1.5 text-lg font-semibold leading-snug text-ink">
                        <Link href={`/news/${n.slug}`} className="hover:text-royal">
                          {n.title}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-body">{n.excerpt}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="shell pb-8">
        <div className="grid gap-4 rounded-[16px] bg-paper p-7 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <Eyebrow>Monthly letter</Eyebrow>
            <h2 className="mt-2 text-lg font-semibold text-ink">Prefer it as one letter a month?</h2>
            <p className="mt-1 text-sm text-body">The newsletter collects the month&rsquo;s updates, with the numbers behind them.</p>
          </div>
          <Link href="/newsletters" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
            Read past issues <Icon name="arrow" size={15} />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
