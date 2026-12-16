import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { getInitiatives } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Our initiatives — seven initiatives of care",
  description:
    "A free home for senior citizens, education, medical care, a special school, women empowerment training, Hari Goshala and a pain and palliative care centre — all on one campus in Ambattur, Chennai.",
  alternates: { canonical: "/initiatives" },
};

export default async function InitiativesPage() {
  const initiatives = await getInitiatives();
  return (
    <>
      <PageHero
        eyebrow="Seven initiatives · one campus"
        title={<>Care that meets people where they actually are.</>}
        intro="Anandam is not a single programme with a single waiting list. It is seven, each with its own team, routine and running cost — because the need in one neighbourhood never comes in one shape."
        breadcrumbs={[{ label: "Initiatives" }]}
        tint="#e5f2ff"
        accent="#254a91"
        image="/stock/campus-building.jpg"
        imageAlt="The Anandam campus building, where all seven initiatives sit at one address"
      >
        <div className="flex flex-wrap gap-2">
          {initiatives.map((i) => (
            <a
              key={i.slug}
              href={`#${i.slug}`}
              className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-white"
              style={{ borderColor: `${i.theme.accent}44`, color: i.theme.deep }}
            >
              {i.cardName}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="shell py-16 lg:py-20">
        <div className="mb-10">
          <Note>
            Each initiative below is a separate programme with its own budget. Photographs of the Home, the education centre,
            the special school, the medical centre, the Women Empowerment initiative and the Goshala are the Trust's own;
            others are illustrative while its wider archive is catalogued.
            Programme figures are the Trust&apos;s cumulative counts.
          </Note>
        </div>

        <div className="space-y-6">
          {initiatives.map((ini, i) => (
            <Reveal key={ini.slug} as="section" delay={40}>
              <article
                id={ini.slug}
                className="group grid gap-0 overflow-hidden rounded-[16px] border border-line bg-surface lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div className={`relative min-h-[240px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ini.image}
                    alt={ini.imageAlt}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em]"
                    style={{ background: ini.theme.tint, color: ini.theme.accent }}
                  >
                    {ini.kicker}
                  </span>
                </div>
                <div className="flex flex-col p-6 sm:p-9">
                  <div className="flex items-start gap-4">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                      style={{ background: ini.theme.tint, color: ini.theme.accent }}
                    >
                      <Icon name={ini.icon} size={21} />
                    </span>
                    <div>
                      <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">{ini.name}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-body">{ini.short}</p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-4">
                    {ini.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="text-[0.6rem] uppercase tracking-[0.12em] text-muted">{f.label}</dt>
                        <dd className="tnum mt-0.5 text-sm font-semibold text-ink">{f.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-1 flex-col justify-end">
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">Programmes</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ini.programs.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/initiatives/${ini.slug}/${p.slug}`}
                          className="rounded-full bg-paper px-3 py-1.5 text-xs font-medium text-body transition-colors hover:bg-ink hover:text-white"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/initiatives/${ini.slug}`}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                        style={{ background: ini.theme.accent }}
                      >
                        Explore {ini.cardName} <Icon name="arrow" size={15} />
                      </Link>
                      {ini.donations !== false && (
                        <Link href="/donate" className="text-sm font-semibold text-ink hover:text-royal">
                          Fund it from {ini.tiers[1].amount}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 rounded-[16px] bg-paper p-7 sm:p-10">
          <Eyebrow>Where the money goes</Eyebrow>
          <h2 className="display mt-4 max-w-[26ch] text-[clamp(1.7rem,1.2rem+1.8vw,2.4rem)]">
            Every initiative has a running cost, and every cost is monthly.
          </h2>
          <p className="mt-4 max-w-2xl text-body">
            Rice, dal and cooking oil. Medicines that run out. Fodder that has to be bought before the monsoon. Cloth
            for a new batch of trainees. Monthly giving is what lets the Trust plan rather than react.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/donate" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink">
              Donate <Icon name="heart" size={16} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink">
              Talk to the office
            </Link>
          </div>
        </div>
      </div>

      <CtaBand
        title="Pick an initiative. Fund a week of it."
        text="You do not have to fund everything. A week of meals, a month of medicines, a term of school — each one is a real, finite thing."
      />
    </>
  );
}
