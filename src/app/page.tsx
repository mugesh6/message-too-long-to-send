import Link from "next/link";
import type { Metadata } from "next";
import Hero from "@/components/site/Hero";
import WingsHub from "@/components/site/WingsHub";
import FactsTicker from "@/components/site/FactsTicker";
import Icon from "@/components/site/Icon";
import { ArrowLink, CtaBand, Eyebrow, SectionHead } from "@/components/site/Bits";
import { Counter, Reveal } from "@/components/site/Motion";
import { NewsletterForm } from "@/components/site/Forms";
import { stories } from "@/content/stories";
import { waysToHelp } from "@/content/involve";
import { ORG, TRUST_NOTE } from "@/content/site";
import {
  getGallery,
  getHeroSlides,
  getInitiatives,
  getMission,
  getNews,
  getStats,
  getTimeline,
} from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Anandam Trust — A free home, and seven initiatives of care in Chennai",
  description:
    "Since 1995, Anandam Trust has run a free home for senior citizens in Ambattur, Chennai — with education, medical care, a special school, women's training, a goshala and pain and palliative care alongside it.",
  alternates: { canonical: "/" },
};

const cardLooks = [
  { icon: "heart" as const, tint: "#e5f2ff", accent: "#254a91" },
  { icon: "eye" as const, tint: "#fff0e5", accent: "#b8541a" },
  { icon: "shield" as const, tint: "#e6f5ec", accent: "#1f6b4a" },
  { icon: "heart" as const, tint: "#e5f2ff", accent: "#254a91" },
];

const stripFacts = [
  "Registered public charitable trust · 1995",
  "Free home for senior citizens",
  "No branches, no agents",
  "80G receipts for every gift",
  "Ambattur, Chennai 600053",
  "Seven initiatives of care",
];

export default async function HomePage() {
  const [slides, initiatives, stats, news, gallery, mission, timeline] = await Promise.all([
    getHeroSlides(),
    getInitiatives(),
    getStats(),
    getNews(),
    getGallery(),
    getMission(),
    getTimeline(),
  ]);

  const featured = initiatives[0];
  const education = initiatives[1];
  const homeStats = stats.slice(0, 8);
  const latestNews = news.slice(0, 3);
  const homeGallery = gallery.filter((g) => ["Home", "Campus", "Education", "Women"].includes(g.category)).slice(0, 6);

  return (
    <>
      <Hero slides={slides} />

      <FactsTicker facts={stripFacts} />

      {/* Introduction */}
      <section className="shell grid gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <Reveal>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="display mt-4 text-[clamp(2rem,1.3rem+2.6vw,3.4rem)]">
            Anandam means joy. We built a place that lives up to the name.
          </h2>
          <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-body">
            <p>
              In 1995 a group of families in Ambattur registered a small public charitable trust with one intention:
              nobody in their neighbourhood should grow old alone, unwell, or unable to send a child to school.
            </p>
            <p>
              Three decades later that intention has become <strong className="text-ink">seven initiatives</strong> on one
              campus — a free home for senior citizens, a tuition centre, a medical clinic, a special school, a skills
              initiative for women, a goshala, and comfort care for elders who need round-the-clock attention.
            </p>
            <p>{TRUST_NOTE}</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <ArrowLink href="/about">Read our story</ArrowLink>
            <ArrowLink href="/impact">See the impact</ArrowLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative" variant="zoom">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            <div className="col-span-12 overflow-hidden rounded-[16px] sm:col-span-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/stock/campus-building.jpg"
                alt="The red-tiled Anandam building on Padi Main Road, with its nameboard above the gate"
                width={900}
                height={600}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-3 sm:flex sm:flex-col sm:gap-4">
              <div className="overflow-hidden rounded-[16px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/stock/home-library.jpg"
                  alt="A resident reading in the Home's library"
                  width={420}
                  height={420}
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid flex-1 place-items-center rounded-[16px] bg-gold px-4 py-5 text-center">
                <div>
                  <p className="tnum text-3xl font-semibold text-ink">35</p>
                  <p className="mt-1 text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.12em] text-ink/70">
                    years of
                    <br />
                    service
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 max-w-[26rem] rounded-2xl border border-line bg-surface px-4 py-3 sm:mt-5">
            <p className="serif text-[0.84rem] leading-snug text-ink">
              &ldquo;I came here with one bag and no address. Now I have people who ask whether I slept well.&rdquo;
            </p>
            <p className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted">A resident · since 2014</p>
          </div>
        </Reveal>
      </section>

      {/* Mission, vision, values */}
      <section id="why-we-exist" className="bg-surface py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow={mission.eyebrow}
            title={
              <>
                {mission.title}{" "}
                {mission.titleAccent ? <span className="text-royal">{mission.titleAccent}</span> : null}
                {mission.titleAccent ? "." : null}
              </>
            }
            intro={mission.intro}
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {mission.cards.map((card, index) => {
              const look = cardLooks[index % cardLooks.length];
              return (
                <Reveal key={`${card.title}-${index}`} className="h-full">
                  <article className="flex h-full flex-col rounded-[16px] border border-line bg-paper p-6 transition-shadow hover:shadow-soft">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl"
                      style={{ background: look.tint, color: look.accent }}
                    >
                      <Icon name={look.icon} size={22} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-ink">{card.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{card.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
            {mission.values.map((value, i) => (
              <div key={`${value.title}-${i}`} className="rounded-2xl border border-line bg-paper px-4 py-5">
                <span className="tnum text-xs font-semibold text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-semibold text-ink">{value.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seven wings hub */}
      <section className="shell py-20 lg:py-24">
        <SectionHead
          eyebrow="Our initiatives"
          title={<>Seven ways we show up.</>}
          intro="Each initiative has its own daily routine, its own team and its own running cost. Choose the one that pulls at you."
          action={<ArrowLink href="/initiatives">All initiatives</ArrowLink>}
        />
        <div className="mt-10">
          <WingsHub
            wings={initiatives.map((i) => ({
              slug: i.slug,
              name: i.name,
              kicker: i.kicker,
              short: i.short,
              icon: i.icon,
              image: i.image,
              imageAlt: i.imageAlt,
              tint: i.theme.tint,
              accent: i.theme.accent,
              programs: i.programs.length,
              tier: i.donations === false ? undefined : i.tiers[1].amount,
            }))}
          />
        </div>
      </section>

      {/* Senior home feature */}
      <section className="relative overflow-hidden bg-[#0f2743] py-20 text-white lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-royal/40 blur-3xl" aria-hidden="true" />
        <div className="shell relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 lg:order-1" variant="left">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.imageAlt}
                width={900}
                height={700}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[16px] object-cover"
              />
              <div className="absolute -bottom-5 right-4 rounded-2xl bg-gold px-5 py-4 text-ink shadow-lift sm:right-8">
                <p className="tnum text-2xl font-semibold">110</p>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-ink/70">residents at home</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="order-1 lg:order-2" variant="right">
            <Eyebrow tone="light">Flagship · since 2003</Eyebrow>
            <h2 className="display mt-4 text-[clamp(2rem,1.3rem+2.6vw,3.4rem)] text-white">
              A free home, for as long as life lasts.
            </h2>
            <p className="mt-5 text-white/75">
              24,000 square feet in Ambattur. Furnished rooms, three meals a day, a nurse on campus and a doctor on
              call. Not a paying guest house — a home, at no cost, with no end date.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6 sm:grid-cols-4">
              {featured.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.62rem] uppercase tracking-[0.14em] text-white/50">{f.label}</dt>
                  <dd className="tnum mt-1 text-lg font-semibold text-gold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/initiatives/${featured.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Inside the Home <Icon name="arrow" size={16} />
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-gold hover:text-gold"
              >
                Sponsor a resident
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education feature */}
      <section className="bg-[#fff0e5] py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <Eyebrow>Education · since 2010</Eyebrow>
            <h2 className="display mt-4 text-[clamp(2rem,1.3rem+2.6vw,3.3rem)]">
              The first person in a family to finish school.
            </h2>
            <p className="mt-5 text-body">
              Most dropouts here are not caused by ability. They are caused by a fees notice in December. Anandam pays
              school and college fees directly, supplies the year&rsquo;s books and uniform, and runs a free tuition
              centre six evenings a week.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Fees paid straight to the school, not through a family",
                "Small tuition batches for Classes 6 to 12",
                "Board-exam revision with model papers",
                "College and scholarship application help",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-[0.95rem] text-body">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#b8541a] text-white">
                    <Icon name="check" size={12} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/initiatives/${education.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#b8541a] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                The tuition centre <Icon name="arrow" size={16} />
              </Link>
              <span className="text-sm font-semibold text-[#6d2a0d]">6,500+ students supported</span>
            </div>
          </Reveal>
          <Reveal delay={120} variant="zoom">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/stock/education-tuition.jpg" alt="A teacher with young children at their desks in the evening tuition class" width={520} height={640} loading="lazy" className="aspect-[4/5] w-full rounded-[16px] object-cover" />
              <div className="flex flex-col gap-3 pt-8 sm:gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/stock/education-books.jpg" alt="A student reading at a table in the library" width={520} height={420} loading="lazy" className="aspect-[5/4] w-full rounded-[16px] object-cover" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/stock/education-mentor.jpg" alt="A teacher with teenage students working at their desks" width={520} height={420} loading="lazy" className="aspect-[5/4] w-full rounded-[16px] object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact counters */}
      <section className="shell py-20 lg:py-24">
        <SectionHead
          eyebrow="Cumulative impact"
          title={<>The numbers behind the <span className="text-gold-deep">daily work</span>.</>}
          intro="Counted since each programme began. Cumulative figures, reviewed annually and published in the Trust's annual report."
          action={<ArrowLink href="/impact">Read the impact report</ArrowLink>}
        />
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-4">
          {homeStats.map((s) => (
            <div key={s.label} className="flex flex-col bg-surface p-5 sm:p-7">
              <dt className="order-2 mt-2 text-sm font-semibold text-ink">{s.label}</dt>
              <dd className="display order-1 text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="order-3 mt-1 text-xs leading-relaxed text-muted">{s.note}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-muted">
          Figures reported by the Trust; individual programme counts are confirmed in the annual report.
        </p>
      </section>

      {/* Stories */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Stories from the campus"
            title="What change actually looks like."
            intro="Not campaigns — Tuesdays. A word spoken for the first time, a sewing machine that pays for itself, a door with a name on it."
            action={<ArrowLink href="/impact">All stories</ArrowLink>}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stories.slice(0, 3).map((story, i) => (
              <Reveal key={story.slug} delay={i * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-paper">
                  <Link href={`/stories/${story.slug}`} className="block overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      width={720}
                      height={480}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                      {story.category} · {story.readMinutes} min read
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
                      <Link href={`/stories/${story.slug}`} className="hover:text-royal">
                        {story.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{story.dek}</p>
                    <div className="mt-4">
                      <ArrowLink href={`/stories/${story.slug}`}>Read the story</ArrowLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery mosaic */}
      <section className="shell py-20 lg:py-24">
        <SectionHead
          eyebrow="From the campus"
          title="Ordinary days, in pictures."
          intro="Illustrative photographs while the Trust catalogues its own archive."
          action={<ArrowLink href="/gallery">Open the gallery</ArrowLink>}
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {homeGallery.map((g, i) => (
            <Link
              key={g.src + i}
              href="/gallery"
              className={`group relative overflow-hidden rounded-[16px] ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.src}
                alt={g.alt}
                width={800}
                height={800}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                  i === 0 ? "aspect-square" : "aspect-square"
                }`}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.caption}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Voices */}
      <section className="relative overflow-hidden bg-[#f5b942] py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="#142b49" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="shell relative grid gap-10 md:grid-cols-2">
          {[
            {
              quote:
                "I stitched my first blouse in the third week. My daughter wore it to school and told everyone her mother made it.",
              by: "A tailoring graduate",
              role: "Women Empowerment, batch of 2023",
            },
            {
              quote:
                "I volunteer on Sundays for the doubt sessions. The children ask better questions than my college students did.",
              by: "A volunteer teacher",
              role: "Tuition centre",
            },
          ].map((v) => (
            <Reveal key={v.by}>
              <figure className="flex h-full flex-col justify-between rounded-[16px] bg-paper p-7 shadow-soft sm:p-9">
                <Icon name="quote" size={32} className="text-gold-deep" />
                <blockquote className="serif mt-5 text-[1.35rem] leading-snug text-ink sm:text-[1.55rem]">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="block text-sm font-semibold text-ink">{v.by}</span>
                  <span className="text-xs uppercase tracking-[0.12em] text-muted">{v.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="shell py-20 lg:py-24">
        <SectionHead
          eyebrow="Our journey"
          title="Thirty years, one address."
          intro="Anandam has grown initiative by initiative, never by opening a second branch."
          action={<ArrowLink href="/about">The full history</ArrowLink>}
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {timeline.slice(0, 8).map((t) => (
            <li key={t.year} className="relative border-t-2 border-line pt-5">
              <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-gold" aria-hidden="true" />
              <p className="tnum text-sm font-semibold text-royal">{t.year}</p>
              <h3 className="mt-1 font-semibold leading-snug text-ink">{t.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Ways to help */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Get involved"
            title="You do not need to be rich. You need to choose."
            intro="Money helps most, because the kitchen does not run on goodwill. But time, skills and a shared post all count."
            action={<ArrowLink href="/get-involved">All the ways to help</ArrowLink>}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {waysToHelp.slice(0, 4).map((w, i) => (
              <Reveal key={w.slug} delay={i * 70}>
                <Link
                  href={w.href}
                  className="group flex h-full flex-col rounded-[16px] border border-line bg-paper p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: w.tint, color: w.accent }}>
                      <Icon name={w.icon} size={21} />
                    </span>
                    <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{w.kicker}</span>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{w.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{w.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
                    Continue <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency + newsletter */}
      <section className="shell grid gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <Reveal>
          <Eyebrow>Transparency</Eyebrow>
          <h2 className="display mt-4 text-[clamp(1.9rem,1.3rem+2.2vw,2.9rem)]">You are entitled to ask where it goes.</h2>
          <div className="mt-7 space-y-3">
            {[
              ["Receipted, every time", "Every gift is receipted with an 80G receipt and the Trust's registration details."],
              ["Audited accounts", "Annual accounts are audited and included in the annual report, available from the office."],
              ["No agents", "The Trust does not authorise any individual or agency to collect donations on its behalf."],
              ["One campus", TRUST_NOTE],
            ].map(([title, text]) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint text-[#1f6b4a]">
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="h-full overflow-hidden rounded-[16px] bg-ink p-7 text-white sm:p-9">
            <Eyebrow tone="light">Monthly letter</Eyebrow>
            <h2 className="display mt-4 text-[1.9rem] text-white">One letter. Real numbers.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              What the kitchen spent, what the clinic treated, which child passed, what the goshala needs. Sent at the
              start of each month, written by the office.
            </p>
            <div className="mt-6">
              <NewsletterForm compact />
            </div>
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs uppercase tracking-[0.14em] text-white/45">Or simply call</p>
              <a href={`tel:+91${ORG.landline.replace(/-/g, "")}`} className="mt-1 flex items-center gap-2 text-lg font-semibold text-gold">
                <Icon name="phone" size={18} /> {ORG.landline}
              </a>
              <p className="mt-1 text-xs text-white/50">{ORG.landlineHours}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact strip */}
      <section className="shell pb-8">
        <div className="grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-3">
          {[
            { icon: "pin", label: "Visit", value: `${ORG.address.line1}, ${ORG.address.line2}, Chennai ${ORG.address.pincode}`, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ORG.mapQuery)}` },
            { icon: "phone", label: "Call", value: ORG.landline, href: `tel:+91${ORG.landline.replace(/-/g, "")}` },
            { icon: "mail", label: "Write", value: ORG.email, href: `mailto:${ORG.email}` },
          ].map((c) => (
            <a key={c.label} href={c.href} className="group bg-surface p-6 transition-colors hover:bg-paper">
              <span className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                <Icon name={c.icon} size={15} /> {c.label}
              </span>
              <p className="mt-2 text-sm font-medium leading-relaxed text-ink group-hover:text-royal">{c.value}</p>
            </a>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
