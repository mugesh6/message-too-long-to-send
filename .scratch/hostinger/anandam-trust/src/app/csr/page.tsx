import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { EnquiryForm } from "@/components/site/Forms";
import { csrTiers } from "@/content/involve";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Corporate partnerships and CSR",
  description:
    "Adopt a programme, fund a room or bring a team for a volunteering day at Anandam Trust, Chennai. 80G receipts and utilisation reports.",
  alternates: { canonical: "/csr" },
};

export default function CsrPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate & CSR"
        title={<>A partnership with a paper trail.</>}
        intro="Companies fund a programme, a room or a day of volunteering. In return they get a signed agreement, receipts, a plan with milestones and a report that says what happened."
        breadcrumbs={[{ href: "/get-involved", label: "Get involved" }, { label: "Corporate" }]}
        tint="#e6f5ec"
        accent="#1f6b4a"
        image="/stock/campus-building.jpg"
        imageAlt="The Anandam campus building in Ambattur"
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-body">
          <span className="flex items-center gap-1.5"><Icon name="check" size={13} className="text-[#1f6b4a]" /> 80G receipts</span>
          <span className="flex items-center gap-1.5"><Icon name="check" size={13} className="text-[#1f6b4a]" /> Quarterly utilisation report</span>
          <span className="flex items-center gap-1.5"><Icon name="check" size={13} className="text-[#1f6b4a]" /> Site visit for your team</span>
        </div>
      </PageHero>

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Three structures</Eyebrow>
            <h2 className="display mt-3 text-[clamp(1.7rem,1.3rem+1.7vw,2.4rem)]">Pick the scale that fits your budget.</h2>
            <div className="mt-6 space-y-4">
              {csrTiers.map((t, i) => (
                <article key={t.name} className="rounded-[16px] border border-line bg-surface p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-ink">{t.name}</h3>
                    <span className="tnum text-sm font-semibold text-[#1f6b4a]">{t.amount}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-body">{t.text}</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-xs text-body">
                        <Icon name="check" size={13} className="mt-0.5 shrink-0 text-[#1f6b4a]" /> {p}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-3 block text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                    Structure {String(i + 1).padStart(2, "0")}
                  </span>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[16px] bg-paper p-5">
                <Eyebrow>The process</Eyebrow>
                <ol className="mt-3 space-y-2 text-sm text-body">
                  {[
                    "Enquiry and a call with the Managing Trustee",
                    "Scope agreed: programme, amount, deliverables",
                    "Written agreement and transfer",
                    "Milestones, photographs and a utilisation report",
                    "Optional staff volunteering day",
                  ].map((s, i) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="tnum shrink-0 font-semibold text-[#1f6b4a]">{i + 1}.</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-[16px] border border-line bg-surface p-5">
                <Eyebrow>What we will not do</Eyebrow>
                <ul className="mt-3 space-y-2 text-sm text-body">
                  {[
                    "No photographs of residents or children in your collateral without written consent",
                    "No logo placement that implies endorsement of a product",
                    "No fee or commission on any gift",
                    "No unspent funds held without written agreement",
                  ].map((s) => (
                    <li key={s} className="flex gap-2">
                      <Icon name="close" size={14} className="mt-1 shrink-0 text-orange-deep" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4">
              <Note>
                Foreign contributions require FCRA registration, which the Trust does not currently hold. Indian
                subsidiaries of foreign companies can give from within India.
              </Note>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-surface p-6 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-xl font-semibold text-ink">Start a conversation</h2>
            <p className="mt-1 text-sm text-body">
              Tell us your budget and what your team cares about. We will suggest something that actually fits.
            </p>
            <div className="mt-5">
              <EnquiryForm reason="Corporate partnership" />
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">Managing Trustee</p>
              {ORG.contacts.corporate.map((c) => (
                <a key={c.phone} href={`tel:+91${c.phone}`} className="mt-1 flex items-center justify-between text-sm text-ink hover:text-royal">
                  <span>{c.name}</span>
                  <span className="tnum text-xs font-semibold">{c.phone}</span>
                </a>
              ))}
              <Link href="/about" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                Governance and trustees <Icon name="arrow" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="One room, funded once, changes a decade of care."
        text="The palliative care building fund and the therapy rooms are the projects most in need of a single committed partner."
        primary={{ href: "/contact", label: "Request the project brief" }}
        secondary={{ href: "/impact", label: "See the impact" }}
      />
    </>
  );
}
