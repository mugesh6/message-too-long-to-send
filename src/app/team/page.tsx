import type { Metadata } from "next";
import { ArrowLink, Breadcrumbs, CtaBand, Eyebrow } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { getTrustees } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Our Team — the trustees of Anandam Trust",
  description:
    "Meet the five trustees who govern Anandam Trust: Ms. Bhageerathy Ramamoorthy, Mr. K. Narayanan, Mr. R. Rajkumar, Prof. Anand Jagadeesan and Mr. S. Ramamoorthy.",
  alternates: { canonical: "/team" },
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

export default async function TeamPage() {
  const trustees = await getTrustees();

  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="shell py-10 lg:py-14">
          <Breadcrumbs items={[{ label: "Our Team" }]} />
          <div className="mt-6">
            <Eyebrow>Our Team</Eyebrow>
          </div>
          <h1 className="display mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)]">The people who carry the Trust.</h1>
          <p className="mt-5 max-w-3xl text-[1.02rem] leading-relaxed text-body">
            <strong className="font-semibold text-ink">Trustees:</strong> The management of all our activities is
            overseen by our Managing Trustee, who is supported by an able team of committed Trustees in administration,
            strategy planning, liaison with donors and government agencies, resource mobilization, project planning and
            implementation.
          </p>
        </div>
      </section>

      <section className="shell py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {trustees.map((t, i) => (
            <Reveal key={t.name} variant="up" delay={i * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-paper">
                <div className="flex justify-center px-4 pt-6">
                  {portraits[t.name] ? (
                    <img
                      src={portraits[t.name]}
                      alt={`Portrait of ${t.name}`}
                      width={460}
                      height={460}
                      loading="lazy"
                      className="h-36 w-36 rounded-full border border-line object-cover"
                    />
                  ) : (
                    <span className="grid h-36 w-36 place-items-center rounded-full bg-royal/10 text-2xl font-semibold text-royal">
                      {initials(t.name)}
                    </span>
                  )}
                </div>
                <div className="mt-5 flex flex-1 flex-col bg-[#0f2743] px-4 py-5 text-center">
                  <h2 className="text-sm font-semibold leading-snug text-white">{t.name}</h2>
                  <p className="mt-1 text-[0.66rem] uppercase tracking-[0.12em] text-gold">{t.role}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#c9d4e1]">{t.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ArrowLink href="/about">Read how the Trust is governed</ArrowLink>
          <ArrowLink href="/get-involved">Work with the team</ArrowLink>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
