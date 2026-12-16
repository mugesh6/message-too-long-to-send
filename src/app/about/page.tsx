import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { ArrowLink, CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { TRUST_NOTE } from "@/content/site";
import { getSiteConfig, getTimeline, getTrustees } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "About the Trust — thirty years in Ambattur",
  description:
    "Anandam Trust was registered in 1995 and opened its free home for senior citizens in 2003. Read the history, the people who run it, and how it is governed.",
  alternates: { canonical: "/about" },
};

const portraits: Record<string, string> = {
  "Ms. Bhageerathy Ramamoorthy": "/stock/trustees/bhageerathy.jpg",
  "Mr. K. Narayanan": "/stock/trustees/narayanan.jpg",
  "Mr. R. Rajkumar": "/stock/trustees/rajkumar.jpg",
  "Prof. Anand Jagadeesan": "/stock/trustees/anand.jpg",
  "Mr. S. Ramamoorthy": "/stock/trustees/ramamoorthy.jpg",
};

const initials = (name: string) =>
  name
    .replace(/^(Ms\.|Mr\.|Mrs\.|Prof\.)\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default async function AboutPage() {
  const [trustees, site, timeline] = await Promise.all([
    getTrustees(),
    getSiteConfig(),
    getTimeline(),
  ]);
  return (
    <>
      <PageHero
        eyebrow="About Anandam"
        title={<>Thirty years, one address, seven initiatives.</>}
        intro="A trust registered by families in Ambattur in 1995, which opened a free home in 2003 and has grown initiative by initiative since — never by opening a second branch."
        breadcrumbs={[{ label: "About" }]}
        tint="#fff0e5"
        accent="#a0480f"
        image="/stock/campus-building.jpg"
        imageAlt="The Anandam building in Ambattur, with its red-tiled roofs and nameboard"
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {[
            ["Founded", "1995"],
            ["Free home since", "2003"],
            ["Team", "140+"],
            ["Campus", "24,000 sq ft"],
          ].map(([k, v]) => (
            <span key={k}>
              <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-muted">{k}</span>
              <span className="tnum block text-lg font-semibold text-ink">{v}</span>
            </span>
          ))}
        </div>
      </PageHero>

      <section className="shell grid gap-12 py-16 lg:grid-cols-[1fr_0.85fr] lg:py-20">
        <div className="prose-anandam">
          <Eyebrow>The story</Eyebrow>
          <h2 className="display mt-4 text-[clamp(1.8rem,1.3rem+2vw,2.7rem)]">
            It started with an empty house and a question about a neighbour.
          </h2>
          <p className="mt-6 text-[1.06rem] leading-relaxed text-ink">
            In the early 1990s, a group of families in Ambattur noticed the same thing in their own streets: elderly
            people who had worked their whole lives, now living alone, without income, and without anyone to check on
            them.
          </p>
          <p>
            In 1995 they registered Anandam Trust as a public charitable trust. They began with small acts — groceries,
            medicine, a visit — and quickly discovered that small acts were not enough. What an older person without a
            family needed was a roof, a routine and a doctor, permanently.
          </p>
          <p>
            In 2003 the Trust opened a free home for senior citizens on 24,000 square feet of land in Ambattur. It was
            not a paying guest house. It was not a hostel with a monthly bill. Residents came, and stayed, at no cost.
          </p>
          <blockquote>
            The rule we set in 2003 has not changed: once someone is home, they are home for as long as they live.
          </blockquote>
          <p>
            Every initiative since then has followed the same logic. Children were dropping out of school for want of fees, so
            the Trust began paying fees in 2010. Families were delaying treatment they could not afford, so a free
            medical centre opened in 2015. Cattle were being abandoned in the area, so the Goshala began in 2021.
            Children with learning difficulties were being written off, so the Special School opened in 2022. Elders
            needed more care than a home could give, so round-the-clock comfort care began inside the Home in 2024.
          </p>
          <p>
            The Pain &amp; Palliative Care Centre — 50+ beds, opening in 2027 — is the next one. It will not be the last.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ArrowLink href="/initiatives">The seven initiatives</ArrowLink>
            <ArrowLink href="/impact">What it has added up to</ArrowLink>
          </div>
        </div>

        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[16px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/stock/home-hero.jpg"
              alt="Residents bowing in a moment of respect at a morning gathering in the Home"
              width={800}
              height={640}
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <h3 className="font-semibold text-ink">Anandam in one paragraph</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              A free home for senior citizens, a fee-paying-free school support programme, a free clinic, a special
              school, a women&apos;s skills initiative, a goshala and a pain and palliative care centre. One campus. No branches. No
              agents.
            </p>
            <p className="mt-4 rounded-xl bg-paper p-3 text-xs leading-relaxed text-muted">{TRUST_NOTE}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="shell">
          <Eyebrow>What we believe</Eyebrow>
          <h2 className="display mt-4 max-w-[24ch] text-[clamp(1.8rem,1.3rem+2vw,2.7rem)]">
            Care is a practice, not a feeling.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "A home, not a bed",
                text: "Residents decorate their rooms, keep their routines and sit on the resident committee. Care that removes choice is not care.",
                icon: "home",
              },
              {
                title: "Free means free",
                text: "No fees, no deposits, no contribution from families who cannot pay. If a service is advertised as free, it is free.",
                icon: "shield",
              },
              {
                title: "Fix the reason",
                text: "A meal helps today. A tuition class, a sewing machine or a free clinic changes what happens next year.",
                icon: "leaf",
              },
              {
                title: "Records, always",
                text: "Every resident has a medical file. Every donation has a receipt. Every programme has a count that can be checked.",
                icon: "book",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <article className="h-full rounded-[16px] border border-line bg-paper p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal/10 text-royal">
                    <Icon name={v.icon} size={20} />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-20">
        <Eyebrow>Our journey</Eyebrow>
        <h2 className="display mt-4 text-[clamp(1.8rem,1.3rem+2vw,2.7rem)]">Eight dates that explain the campus.</h2>
        <ol className="relative mt-10 space-y-0 border-l-2 border-line pl-6 sm:pl-10">
          {timeline.map((t) => (
            <li key={t.year} className="relative pb-9 last:pb-0">
              <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-paper bg-gold sm:-left-[47px]" aria-hidden="true" />
              <p className="tnum text-sm font-semibold text-royal">{t.year}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{t.title}</h3>
              <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-body">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#0f2743] py-16 text-white lg:py-20">
        <div className="shell">
          <Eyebrow tone="light">Governance</Eyebrow>
          <h2 className="display mt-4 max-w-[22ch] text-[clamp(1.8rem,1.3rem+2vw,2.7rem)] text-white">
            The board that carries the responsibility.
          </h2>
          <p className="mt-4 max-w-2xl text-white/70">
            Anandam is governed by its {trustees.length} trustees, who serve without remuneration. Day-to-day running is
            delegated to programme heads and a 140-strong team of caretakers, teachers, nurses, therapists, cooks and
            administrators.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trustees.map((t) => (
              <Reveal key={t.name}>
                <article className="flex h-full flex-col overflow-hidden rounded-[16px] border border-white/10 bg-white/5">
                  <div className="flex justify-center px-4 pt-5">
                    {portraits[t.name] ? (
                      <img
                        src={portraits[t.name]}
                        alt={`Portrait of ${t.name}`}
                        width={460}
                        height={460}
                        loading="lazy"
                        className="h-28 w-28 rounded-full border-2 border-white/20 object-cover"
                      />
                    ) : (
                      <span className="grid h-28 w-28 place-items-center rounded-full bg-gold text-xl font-semibold text-ink">
                        {initials(t.name)}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex flex-1 flex-col px-4 pb-5 text-center">
                    <h3 className="text-sm font-semibold leading-snug text-white">{t.name}</h3>
                    <p className="mt-0.5 text-[0.66rem] uppercase tracking-[0.12em] text-gold">{t.role}</p>
                    <p className="mt-3 flex-1 text-xs leading-relaxed text-[#c9d4e1]">{t.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-deep"
            >
              Meet our team
            </Link>
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <Eyebrow>The team</Eyebrow>
          <h2 className="display mt-4 text-[clamp(1.7rem,1.3rem+1.6vw,2.4rem)]">140 people, most of them unseen.</h2>
          <p className="mt-4 text-body">
            The work that makes a campus function rarely appears in a photograph: the cook who starts at five, the
            night nurse, the physiotherapy assistant, the tailor who teaches a beginner how to hold a needle.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-body">
            {[
              ["Care team", "Caretakers, night supervisors, housekeeping"],
              ["Health team", "Nurses, visiting doctors, pharmacists, physiotherapists"],
              ["Teaching team", "Tuition teachers, special educators, therapists"],
              ["Skills team", "Tailoring, aari, bakery and computer instructors"],
              ["Goshala team", "Keepers and a visiting veterinarian"],
              ["Office team", "Accounts, admissions, donor relations, communications"],
            ].map(([k, v]) => (
              <li key={k} className="flex gap-3 border-b border-line pb-2.5">
                <span className="w-28 shrink-0 font-semibold text-ink">{k}</span>
                <span className="text-muted">{v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Eyebrow>Accountability</Eyebrow>
          <h2 className="display mt-4 text-[clamp(1.7rem,1.3rem+1.6vw,2.4rem)]">What you can hold us to.</h2>
          <div className="mt-6 space-y-3">
            {[
              ["Registered public charitable trust", "Registered in 1995 under the Indian Trusts Act, with a board of five trustees."],
              ["80G receipts", "Donations are eligible for deduction under Section 80G; confirm current validity with the office before relying on it."],
              ["Audited accounts", "Annual accounts are audited and published in the Trust's annual report."],
              ["No FCRA registration", "The Trust cannot currently accept foreign contributions. Please contact the office before transferring from abroad."],
              ["No collectors", "No individual or agency is authorised to collect money on the Trust's behalf."],
            ].map(([t, d]) => (
              <div key={t} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-[#1f6b4a]">
                  <Icon name="check" size={13} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{t}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-body">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Note>
              Want the annual report, the audit or a specific utilisation statement? Write to {site.email} or call{" "}
              {site.landline}.
            </Note>
          </div>
        </div>
      </section>

      <section className="shell pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-line bg-surface px-6 py-5">
          <p className="text-sm text-body">
            <strong className="text-ink">Media, researchers or CSR teams:</strong> the office can arrange a campus visit
            and a briefing.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
            Contact the office <Icon name="arrow" size={15} />
          </Link>
        </div>
      </section>

      <CtaBand title="Thirty years is a long time to keep a promise." text="Help the next thirty start well." />
    </>
  );
}
