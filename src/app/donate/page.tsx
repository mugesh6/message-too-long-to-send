import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, FaqList, Note, PageHero, SectionHead } from "@/components/site/Bits";
import DonationDesk from "@/components/site/DonationDesk";
import { donationFaqs } from "@/content/involve";
import { ORG } from "@/content/site";
import { isDemo } from "@/lib/site-mode";
import { getDonationCauses } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Donate — pick the cause, see the amount, pay securely",
  description:
    "Give to Anandam Trust, Chennai: choose the Home, education, medical care, the special school, women's training, the Goshala or pain and palliative care, pick a listed amount and pay by card, UPI or netbanking. 80G receipts issued.",
  alternates: { canonical: "/donate" },
};

export default async function DonatePage() {
  const causes = await getDonationCauses();
  const gateway = {
    ready: Boolean(
      process.env.CCAVENUE_MERCHANT_ID && process.env.CCAVENUE_ACCESS_CODE && process.env.CCAVENUE_WORKING_KEY,
    ),
    mode: (process.env.CCAVENUE_ENV?.toLowerCase() === "live" ? "live" : "sandbox") as "live" | "sandbox",
    demo: isDemo(),
  };

  const chips = ["80G receipt for every gift", "Card · UPI · netbanking", "Paid on CCAvenue's secure page"];

  return (
    <>
      <PageHero
        eyebrow="Donate · Chennai"
        title={<>Choose the exact thing your gift buys.</>}
        intro="One page for the initiatives that take gifts online. Pick the cause that matters to you, choose a listed amount — ₹500 for a school uniform, ₹5,000 for a month of a cow's fodder — and pay in a minute. Every gift is receipted under 80G. Women Empowerment is funded by its CSR partner, so it is not listed here."
        breadcrumbs={[{ label: "Donate" }]}
        tint="#fff7e3"
        accent="#6f4b07"
      >
        <div className="flex flex-wrap gap-3 text-xs">
          {chips.map((t) => (
            <span key={t} className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 font-medium text-ink">
              <Icon name="check" size={13} className="text-[#1f6b4a]" /> {t}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="shell py-12 lg:py-16" aria-labelledby="desk">
        <div className="max-w-2xl">
          <Eyebrow>The giving desk</Eyebrow>
          <h2 id="desk" className="display mt-3 text-[clamp(1.8rem,1.3rem+2vw,2.8rem)]">
            {causes.length} ways to help. One minute to give.
          </h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-body">
            Start with the initiative you care about, then choose what your money funds. Amounts are the Trust&apos;s published
            rates — the same list the office uses at the counter.
          </p>
        </div>

        <div className="mt-8">
          <DonationDesk gateway={gateway} causes={causes} />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { icon: "phone", t: "Donations desk", v: "94449 53268", href: "tel:+919444953268" },
            {
              icon: "whatsapp",
              t: "WhatsApp",
              v: "Message us",
              href: `https://wa.me/${ORG.whatsapp}?text=${encodeURIComponent("I would like to donate to Anandam Trust.")}`,
            },
            { icon: "mail", t: "Email", v: ORG.email, href: `mailto:${ORG.email}?subject=Donation%20enquiry` },
          ].map((c) => (
            <a key={c.t} href={c.href} className="group rounded-2xl border border-line bg-surface p-4 transition-colors hover:bg-paper">
              <span className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-muted">
                <Icon name={c.icon} size={14} /> {c.t}
              </span>
              <span className="mt-1.5 block break-all text-sm font-semibold text-ink group-hover:text-royal">{c.v}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-ink py-14 text-white lg:py-18" aria-labelledby="after">
        <div className="shell">
          <Eyebrow tone="light">After you press donate</Eyebrow>
          <h2 id="after" className="display mt-3 max-w-[24ch] text-[clamp(1.7rem,1.2rem+2.2vw,2.7rem)] text-white">
            Three steps, no surprises.
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Pick the cause and the amount",
                d: "The amount on the button is the amount charged. Nothing is added on top.",
              },
              {
                n: "02",
                t: "Pay on CCAvenue's secure page",
                d: "Card, UPI (GPay, PhonePe), netbanking and wallets on the Trust's own merchant account. Anandam never sees your card details.",
              },
              {
                n: "03",
                t: "Receipt within three working days",
                d: "An 80G receipt reaches your email with the initiative you chose, so you know what your gift funded.",
              },
            ].map((s) => (
              <li key={s.n} className="border-t border-white/15 pt-5">
                <span className="serif text-3xl font-semibold text-gold">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d5deeb]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-14 lg:py-18" aria-labelledby="other">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <Eyebrow>Other ways to give</Eyebrow>
            <h2 id="other" className="display mt-3 text-[clamp(1.7rem,1.2rem+1.8vw,2.4rem)]">
              If the button is not your way.
            </h2>
            <div className="mt-5 divide-y divide-line rounded-[16px] border border-line bg-surface">
              {[
                {
                  t: "Monthly standing instruction",
                  d: "The most useful kind of gift. ₹500 a month covers a resident's meals all year; the office sets up the mandate and sends a receipt each month.",
                },
                {
                  t: "Bank transfer, cheque or UPI",
                  d: "Account details are shared by the office on official letterhead, together with the Trust's registration number, so nothing has to be trusted from a website.",
                },
                {
                  t: "Corporate CSR and named projects",
                  d: "Programme funding from ₹1,00,000 a year, with quarterly utilisation reports and a site visit for your team.",
                },
                {
                  t: "Goods and services",
                  d: "Rice, dal, medicines, fodder, school kits, machines for the tailoring unit, or professional time.",
                },
              ].map((r) => (
                <div key={r.t} className="flex items-start gap-4 p-5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky text-royal">
                    <Icon name="gift" size={16} />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] font-semibold text-ink">{r.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Link href="/csr" className="rounded-full border border-line px-4 py-2 font-medium text-ink hover:border-royal hover:text-royal">
                Corporate giving
              </Link>
              <Link href="/celebrate" className="rounded-full border border-line px-4 py-2 font-medium text-ink hover:border-royal hover:text-royal">
                Give in memory or in celebration
              </Link>
              <Link href="/volunteer" className="rounded-full border border-line px-4 py-2 font-medium text-ink hover:border-royal hover:text-royal">
                Volunteer instead
              </Link>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-[#fff7e3] p-6 sm:p-7">
            <p className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[#6b4f08]">
              <Icon name="shield" size={15} /> Where the money goes
            </p>
            <h2 className="display mt-3 text-[1.5rem] leading-tight">Receipted, reported, audited.</h2>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-[#4a3a06]">
              {[
                "Anandam Trust is a registered public charitable trust in Chennai, serving since 1995.",
                "Gifts are pooled into the initiative you choose and spent on its running costs — food, medicines, teaching, fodder or staff.",
                "80G receipts carry the registration details; the office confirms current validity before you rely on it for your return.",
                "Utilisation summaries are shared on request, and the Trust's accounts are audited annually.",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-[#1f6b4a]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#6f4b07]/20 pt-4 text-xs leading-relaxed text-[#5a4308]">
              No individual or agency is authorised to collect donations on the Trust&apos;s behalf. Please give only through
              this page, the office, or its verified channels.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-14" aria-label="Donation questions">
        <SectionHead eyebrow="Donation questions" title="Before you give." />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <FaqList items={donationFaqs} />
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Donations desk</p>
            <div className="mt-3 space-y-3">
              {ORG.contacts.donations.map((p) => (
                <a key={p.phone} href={`tel:+91${p.phone}`} className="flex items-center justify-between gap-2 text-sm text-ink hover:text-royal">
                  <span>{p.name}</span>
                  <span className="tnum text-xs font-semibold">{p.phone}</span>
                </a>
              ))}
              {ORG.contacts.corporate.map((p) => (
                <div key={p.phone} className="border-t border-line pt-3">
                  <p className="text-[0.62rem] uppercase tracking-[0.12em] text-muted">Corporate &amp; CSR</p>
                  <a href={`tel:+91${p.phone}`} className="flex items-center justify-between gap-2 text-sm text-ink hover:text-royal">
                    <span>{p.name}</span>
                    <span className="tnum text-xs font-semibold">{p.phone}</span>
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
              {ORG.landlineHours}. Landline {ORG.landline}.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Note>
            Payments are processed by CCAvenue on the Trust&apos;s merchant account. If money leaves your account and no receipt
            arrives, call the office within 7 days and the transaction is refunded. Foreign donations are not accepted — the
            Trust does not hold FCRA registration.
          </Note>
        </div>
      </section>

      <CtaBand
        title="Monthly giving is what lets us plan."
        text="A standing instruction of ₹500 a month covers a resident's meals all year. Set it up with one phone call."
        primary={{ href: "/contact", label: "Talk to the office" }}
        secondary={{ href: "/initiatives", label: "See the seven initiatives" }}
      />
    </>
  );
}

export const dynamic = "force-dynamic";
