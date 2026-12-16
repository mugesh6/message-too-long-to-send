import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { stories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Stories from the campus",
  description:
    "A teacher who came back, a room with a name on the door, the first word spoken — long-form stories from Anandam Trust's seven programmes.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  const [lead, ...rest] = stories;
  return (
    <>
      <PageHero
        eyebrow="Stories"
        title={<>What change actually looks like.</>}
        intro="Not campaigns — Tuesdays. These are written from programme notes, with names withheld at the Trust's request."
        breadcrumbs={[{ label: "Stories" }]}
        tint="#ede5fa"
        accent="#5b3a99"
      />

      <section className="shell py-14 lg:py-20">
        <Reveal>
          <article className="grid gap-8 overflow-hidden rounded-[16px] border border-line bg-surface lg:grid-cols-2">
            <Link href={`/stories/${lead.slug}`} className="group block overflow-hidden">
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
              <Eyebrow>Featured · {lead.category}</Eyebrow>
              <h2 className="display mt-4 text-[clamp(1.8rem,1.3rem+2vw,2.8rem)]">
                <Link href={`/stories/${lead.slug}`} className="hover:text-royal">
                  {lead.title}
                </Link>
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-body">{lead.dek}</p>
              <div className="mt-6 flex items-center gap-4 text-sm">
                <Link href={`/stories/${lead.slug}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-white hover:bg-royal">
                  Read the story
                </Link>
                <span className="text-muted">{lead.readMinutes} min read</span>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-surface">
                <Link href={`/stories/${s.slug}`} className="overflow-hidden">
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
                  <Link href={`/stories/${s.slug}`} className="mt-4 text-sm font-semibold text-royal hover:text-ink">
                    Read →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
