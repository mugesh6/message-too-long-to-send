import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { ArrowLink, CtaBand, Eyebrow, PageHero, SectionHead } from "@/components/site/Bits";
import { Counter, Reveal } from "@/components/site/Motion";
import { stories } from "@/content/stories";
import { getInitiatives, getSiteConfig, getStats } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Impact — what thirty years added up to",
  description:
    "220+ elders at home, 6,500+ students supported, 140,523+ patient visits and 1.2 million meals — the cumulative impact of Anandam Trust, and the stories behind the numbers.",
  alternates: { canonical: "/impact" },
};

export default async function ImpactPage() {
  const [initiatives, stats, site] = await Promise.all([getInitiatives(), getStats(), getSiteConfig()]);
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title={<>Numbers with names behind them.</>}
        intro="Cumulative counts from the day each programme opened. They are not a marketing total — each one is a file in the office, a register at a desk, or a person who is still here."
        breadcrumbs={[{ label: "Impact" }]}
        tint="#e6f5ec"
        accent="#1f6b4a"
        image="/stock/home-nursing.jpg"
        imageAlt="A carer helping a resident to dress at his bedside"
      />

      <section className="shell py-16 lg:py-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-6 sm:p-7">
              <dd className="display text-[clamp(1.6rem,1.1rem+1.6vw,2.5rem)]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm font-semibold text-ink">{s.label}</dt>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.note}</p>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
          Figures are cumulative since each programme began and are reviewed annually. Counts differ from a single
          year&rsquo;s throughput; the annual report breaks them down by year and by initiative. Where a number cannot be
          independently verified, the Trust says so rather than rounding up.
        </p>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="Initiative by initiative"
            title="Where the numbers come from."
            intro="Each initiative keeps its own register. These are the counts that register produces."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {initiatives.map((i, idx) => (
              <Reveal key={i.slug} delay={idx * 50}>
                <Link
                  href={`/initiatives/${i.slug}`}
                  className="group flex h-full items-start gap-4 rounded-[16px] border border-line bg-paper p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: i.theme.tint, color: i.theme.accent }}>
                    <Icon name={i.icon} size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-ink group-hover:text-royal">{i.cardName}</h3>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {i.facts.slice(0, 4).map((f) => (
                        <div key={f.label}>
                          <p className="tnum text-sm font-semibold text-ink">{f.value}</p>
                          <p className="text-[0.62rem] uppercase tracking-[0.1em] text-muted">{f.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-20">
        <SectionHead
          eyebrow="Stories"
          title="The part a counter cannot hold."
          intro="Names are withheld at the Trust's request. The situations are drawn from programme notes and reviewed by the office."
          action={<ArrowLink href="/stories">All stories</ArrowLink>}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-surface">
                <Link href={`/stories/${s.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.imageAlt} width={640} height={420} loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {s.category} · {s.readMinutes} min
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
                    <Link href={`/stories/${s.slug}`} className="hover:text-royal">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{s.dek}</p>
                  <div className="mt-4">
                    <ArrowLink href={`/stories/${s.slug}`}>Read</ArrowLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <Eyebrow>Go deeper</Eyebrow>
            <h2 className="display mt-4 text-[clamp(1.8rem,1.3rem+2vw,2.6rem)]">
              Ask for the annual report. It has the unedited version.
            </h2>
            <p className="mt-4 max-w-xl text-body">
              Programme counts, audited accounts, donor acknowledgements and the next year&rsquo;s priorities. The office
              will send a copy or arrange a visit to see the registers themselves.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Request: annual report")}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-royal"
              >
                <Icon name="mail" size={16} /> Request the report
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink hover:bg-surface">
                Book a campus visit
              </Link>
            </div>
          </div>
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">A note on honest numbers</p>
            <ul className="mt-4 space-y-3 text-sm text-body">
              {[
                "We do not count a person twice in a cumulative figure.",
                "We do not quote a cost per meal we cannot substantiate.",
                "We do not publish a resident's name or photograph without consent.",
                "If a figure changes after audit, we correct it here.",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#1f6b4a]" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Every number started with one gift." text="Add to the next column in the annual report." />
    </>
  );
}
