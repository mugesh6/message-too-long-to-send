import type { Metadata } from "next";
import Icon from "@/components/site/Icon";
import { CtaBand, Eyebrow, Note, PageHero } from "@/components/site/Bits";
import { VolunteerForm } from "@/components/site/Forms";
import { volunteerRoles } from "@/content/involve";
import { ORG } from "@/content/site";

export const metadata: Metadata = {
  title: "Volunteer — teach, visit, or lend a professional skill",
  description:
    "Volunteer with Anandam Trust in Ambattur, Chennai: tuition teaching, weekend companionship, medical support, skills training, goshala mornings and remote professional work.",
  alternates: { canonical: "/volunteer" },
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title={<>Two hours a week is not a small thing.</>}
        intro="It is one child who stops falling behind, one resident who has someone to talk to on a Saturday, one trainee who learns to price her work properly."
        breadcrumbs={[{ href: "/get-involved", label: "Get involved" }, { label: "Volunteer" }]}
        tint="#fff0e5"
        accent="#a0480f"
        image="/stock/education-mentor.jpg"
        imageAlt="Illustrative photograph of a teacher helping a student"
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Eyebrow>Open roles</Eyebrow>
            <h2 className="display mt-3 text-[clamp(1.7rem,1.3rem+1.7vw,2.4rem)]">What we actually need.</h2>
            <div className="mt-6 divide-y divide-line rounded-[16px] border border-line bg-surface">
              {volunteerRoles.map((r) => (
                <div key={r.title} className="p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-ink">{r.title}</h3>
                    <span className="rounded-full bg-paper px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-muted">
                      {r.commitment}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{r.text}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Icon name="pin" size={12} /> {r.where}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="check" size={12} /> {r.needs}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Note>
                Work with residents and children is subject to identity verification and a short safeguarding briefing.
                Volunteers are never alone with a beneficiary on a first visit, and photographs of residents or children
                are never taken without written consent.
              </Note>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-surface p-6 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-xl font-semibold text-ink">Offer your time</h2>
            <p className="mt-1 text-sm text-body">Submitting this does not commit you. The office calls to discuss first.</p>
            <div className="mt-5">
              <VolunteerForm />
            </div>
            <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
              Prefer to talk? Call {ORG.landline}, {ORG.landlineHours}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="shell grid gap-6 md:grid-cols-3">
          {[
            {
              t: "What volunteers say",
              q: "I volunteer on Sundays for the doubt sessions. The children ask better questions than my college students did.",
              by: "A volunteer teacher",
            },
            {
              t: "What we ask",
              q: "Turn up when you said you would. The children notice absence more than they notice the syllabus.",
              by: "Tuition centre coordinator",
            },
            {
              t: "What you get",
              q: "A briefing, a named contact, and a short note afterwards on what your time did.",
              by: "The office",
            },
          ].map((c) => (
            <figure key={c.t} className="rounded-[16px] border border-line bg-paper p-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">{c.t}</p>
              <blockquote className="serif mt-3 text-[1.15rem] leading-snug text-ink">{c.q}</blockquote>
              <figcaption className="mt-3 text-xs text-muted">{c.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand
        title="Bring a skill we do not have."
        text="Photography, translation, accounting, legal advice or a Saturday music class — all of it is welcome, and none of it requires a qualification."
        primary={{ href: "/contact", label: "Ask what is needed" }}
        secondary={{ href: "/donate", label: "Give instead" }}
      />
    </>
  );
}
