import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, PageHero, SectionHead } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { waysToHelp } from "@/content/involve";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Get involved — six ways to help",
  description:
    "Donate, volunteer a skill, partner as a company, celebrate an occasion, give in kind or share a story. Every route ends in the same place: a functioning campus.",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title={<>You do not need to be rich. You need to choose.</>}
        intro="Six routes into the same work. Pick the one that fits your money, your time, or your diary — and if none fits, call the office and say so."
        breadcrumbs={[{ label: "Get involved" }]}
        tint="#e5edf7"
        accent="#2b5486"
        image="/stock/home-library.jpg"
        imageAlt="A resident reading in the Home's library"
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/donate" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink">
            Donate <Icon name="heart" size={16} />
          </Link>
          <Link href="/volunteer" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink">
            Volunteer
          </Link>
        </div>
      </PageHero>

      <section className="shell py-16 lg:py-20">
        <SectionHead
          eyebrow="Pick a route"
          title="Six ways in."
          intro="Each one has a different cost and a different commitment. All of them are useful; some are useful every week."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {waysToHelp.map((w, i) => (
            <Reveal key={w.slug} delay={i * 60}>
              <Link
                href={w.href}
                className="group flex h-full flex-col rounded-[16px] border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: w.tint, color: w.accent }}>
                    <Icon name={w.icon} size={22} />
                  </span>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{String(i + 1).padStart(2, "0")} · {w.kicker}</span>
                </div>
                <h2 className="mt-5 text-lg font-semibold text-ink">{w.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{w.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
                  Continue <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="shell">
          <Eyebrow>What happens next</Eyebrow>
          <h2 className="display mt-4 max-w-[26ch] text-[clamp(1.8rem,1.3rem+2vw,2.7rem)]">
            No form disappears into a void.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              ["You write", "One short form, or a phone call. You tell us what you can offer and when."],
              ["We call", "The office calls within two working days to confirm the details and any verification needed."],
              ["You start", "A date, a task and a named person to report to. Volunteers are briefed, not left to wander."],
              ["We tell you", "A short note afterwards — what your time or money did, in numbers."],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-[16px] border border-line bg-paper p-5">
                <span className="tnum text-sm font-semibold text-gold-deep">Step {i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-16">
        <div className="grid gap-6 rounded-[16px] border border-line bg-surface p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <Eyebrow>Not sure where you fit?</Eyebrow>
            <h2 className="display mt-3 text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)]">Tell us what you actually have.</h2>
            <p className="mt-3 max-w-xl text-body">
              A Sunday morning. A car for hospital runs. Tamil translation. Accounting. A camera. Fifty kilos of rice.
              Most of it is on the list somewhere.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <a href={`tel:+91${ORG.landline.replace(/-/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white">
              <Icon name="phone" size={16} /> {ORG.landline}
            </a>
            <a href={`https://wa.me/${ORG.whatsapp}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink">
              <Icon name="whatsapp" size={16} /> WhatsApp the office
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
