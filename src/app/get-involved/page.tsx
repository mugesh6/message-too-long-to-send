import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import HubMatcher from "@/components/site/HubMatcher";
import { hubContributions, hubRoutes, waysToHelp } from "@/content/involve";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Get involved — many hands, one hub",
  description:
    "Pick what you can give — money, time, a skill, goods, an occasion or a voice — and the board shows the Anandam routes that fit. Every route ends on a page that can act on it.",
  alternates: { canonical: "/get-involved" },
};

const steps = [
  ["You choose", "Two taps on the board, or one phone call. Nothing is charged, booked or published by choosing."],
  ["The office calls", "Within two working days, to confirm the detail and any verification — police check for volunteers, 80G details for gifts."],
  ["You start", "A date, a task and a named person to report to. Volunteers are briefed, not left to wander."],
  ["We tell you", "A short note afterwards: what your time or money did, in numbers, with photographs where they exist."],
];

export default function GetInvolvedPage() {
  return (
    <>
      <main className="hub">
        {/* Dashboard hero: the promise on the left, the contribution board on the right. */}
        <section className="border-b border-[var(--hub-line)]">
          <div className="shell grid gap-10 py-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:py-16">
            <div>
              <nav aria-label="Breadcrumb" className="text-[0.74rem] font-medium text-[var(--hub-muted)]">
                <Link href="/" className="hover:text-[var(--hub-accent)] hover:underline">
                  Home
                </Link>
                <span aria-hidden="true" className="px-2 text-[var(--hub-line)]">
                  /
                </span>
                <span aria-current="page">Get involved</span>
              </nav>

              <p className="hub-eyebrow mt-7">Get involved · Chennai</p>

              <h1 className="mt-4 text-[clamp(2.35rem,1.55rem+4.1vw,4.5rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--hub-heading)]">
                Small acts.
                <br />
                Shared strength.
              </h1>

              <p className="mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-[var(--hub-muted)] sm:text-[1.08rem]">
                Find the cause that moves you and the contribution that fits your life. Six routes in, one
                campus out — Ambattur and Melkondaiyur, since 1995.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#matcher" className="hub-cta">
                  Find your way to help
                  <Icon name="arrow" size={16} />
                </a>
                <Link href="/donate" className="hub-ghost">
                  <Icon name="heart" size={16} />
                  Donate now
                </Link>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-[var(--hub-line)] pt-6 sm:grid-cols-3">
                {[
                  ["06", "ways in"],
                  [String(hubRoutes.length), "routes on the board"],
                  ["80G", "receipt for every gift"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="tnum text-[1.5rem] font-bold leading-none text-[var(--hub-heading)]">{value}</dt>
                    <dd className="mt-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--hub-muted)]">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="hub-card p-5 sm:p-6" aria-labelledby="board-title">
              <div className="flex items-center justify-between gap-3">
                <p
                  id="board-title"
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--hub-muted)]"
                >
                  Your contribution board
                </p>
                <span className="inline-flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[var(--hub-accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--hub-accent)]" aria-hidden="true" />
                  Chennai
                </span>
              </div>

              <ul className="mt-4 divide-y divide-[var(--hub-line)]">
                {hubContributions.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-3 py-4 transition-colors hover:text-[var(--hub-accent)]"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[rgba(242,184,75,0.14)] text-[var(--hub-accent)]">
                        <Icon name={item.icon} size={19} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.95rem] font-semibold text-white group-hover:text-[var(--hub-accent)]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[0.78rem] leading-snug text-[var(--hub-muted)]">
                          {item.meta}
                        </span>
                      </span>
                      <Icon
                        name="arrow"
                        size={16}
                        className="shrink-0 text-[var(--hub-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--hub-accent)]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--hub-sunken)] px-4 py-3">
                <span className="text-[0.78rem] text-[var(--hub-muted)]">Take one route, or all three.</span>
                <a href="#matcher" className="text-[0.78rem] font-semibold text-[var(--hub-accent)] hover:underline">
                  Match mine
                </a>
              </div>
            </aside>
          </div>
        </section>

        <HubMatcher />

        {/* The six doorways, as dashboard tiles. */}
        <section id="routes" className="shell pb-16 lg:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="hub-eyebrow">The six doorways</p>
              <h2 className="mt-3 max-w-[20ch] text-[clamp(1.7rem,1.2rem+1.9vw,2.7rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--hub-heading)]">
                Six ways in. One campus out.
              </h2>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[var(--hub-muted)]">
                Each doorway costs something different — an hour, a bag of rice, a birthday — and all of them
                land in the same place: a working kitchen, clinic, classroom and shed.
              </p>
            </div>
            <Link href="/donate" className="hub-ghost">
              Donate now
              <Icon name="arrow" size={16} />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {waysToHelp.map((way, index) => (
              <Reveal key={way.slug} delay={index * 50}>
                <Link href={way.href} className="hub-card hub-card-link group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[rgba(242,184,75,0.14)] text-[var(--hub-accent)]">
                      <Icon name={way.icon} size={20} />
                    </span>
                    <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[var(--hub-muted)]">
                      {String(index + 1).padStart(2, "0")} · {way.kicker}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-white">{way.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--hub-muted)]">{way.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hub-accent)]">
                    Continue
                    <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--hub-line)] bg-[var(--hub-sunken)]">
          <div className="shell py-16 lg:py-20">
            <p className="hub-eyebrow">What happens next</p>
            <h2 className="mt-3 max-w-[24ch] text-[clamp(1.7rem,1.2rem+1.9vw,2.7rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
              No form disappears into a void.
            </h2>
            <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, body], index) => (
                <li key={title} className="hub-card p-5">
                  <span className="tnum text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--hub-accent)]">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--hub-muted)]">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="shell py-16 lg:py-20">
          <div className="hub-card grid gap-6 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="hub-eyebrow">Not sure where you fit?</p>
              <h2 className="mt-3 text-[clamp(1.45rem,1.15rem+1.4vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                Tell us what you actually have.
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--hub-muted)]">
                A Sunday morning. A car for hospital runs. Tamil translation. Accounting. A camera. Fifty
                kilos of rice. Most of it is on the board; the rest goes on the office list.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:+91${ORG.landline.replace(/-/g, "")}`}
                className="hub-cta"
              >
                <Icon name="phone" size={16} />
                {ORG.landline}
              </a>
              <a href={`https://wa.me/${ORG.whatsapp}`} className="hub-ghost">
                <Icon name="whatsapp" size={16} />
                WhatsApp the office
              </a>
            </div>
          </div>
        </section>
      </main>

      <CtaBand
        eyebrow="One board, many hands"
        title="Choose the contribution that fits your week."
        text="A gift keeps the kitchen and clinic running; an hour a week keeps the tuition centre free. Both are counted the same way in the office register."
        primary={{ href: "/donate", label: "Donate now" }}
        secondary={{ href: "/volunteer", label: "Volunteer instead" }}
      />
    </>
  );
}
