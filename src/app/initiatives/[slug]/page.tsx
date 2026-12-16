import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/site/Icon";
import { ArrowLink, Breadcrumbs, CtaBand, Eyebrow, FaqList, Note } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Motion";
import { getInitiatives, getSiteConfig } from "@/lib/cms/public";

type Params = { slug: string };

const ROUTE_WORDS: Record<number, string> = { 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six" };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ini = (await getInitiatives()).find((entry) => entry.slug === slug);
  if (!ini) return { title: "Initiative not found" };
  return {
    title: ini.name,
    description: ini.short,
    alternates: { canonical: `/initiatives/${ini.slug}` },
    openGraph: { title: `${ini.name} · Anandam Trust`, description: ini.short, images: [{ url: ini.image }] },
  };
}

export default async function InitiativePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [initiatives, site] = await Promise.all([getInitiatives(), getSiteConfig()]);
  const ini = initiatives.find((entry) => entry.slug === slug);
  if (!ini) notFound();

  const others = initiatives.filter((i) => i.slug !== ini.slug).slice(0, 3);
  const routeCount = ROUTE_WORDS[ini.programs.length] ?? String(ini.programs.length);
  const askDonation = ini.donations !== false;

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: ini.theme.tint }}>
        <div className="shell grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
          <div>
            <Breadcrumbs items={[{ href: "/initiatives", label: "Initiatives" }, { label: ini.cardName }]} />
            <p className="mt-8 flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em]" style={{ color: ini.theme.accent }}>
              <span className="h-px w-7" style={{ background: ini.theme.accent }} aria-hidden="true" />
              {ini.kicker}
            </p>
            <h1 className="display mt-4 text-[clamp(2.1rem,1.25rem+3.2vw,3.9rem)]">{ini.name}</h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-body">{ini.short}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {ini.donations === false ? (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: ini.theme.accent }}
                >
                  Talk to the Trust <Icon name="arrow" size={16} />
                </Link>
              ) : (
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: ini.theme.accent }}
                >
                  Support this initiative <Icon name="heart" size={16} />
                </Link>
              )}
              <a
                href={`tel:+91${site.landline.replace(/-/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white"
              >
                <Icon name="phone" size={16} /> {site.landline}
              </a>
            </div>
          </div>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ini.image}
              alt={ini.imageAlt}
              width={900}
              height={675}
              className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-lift"
            />
            <div className="absolute -bottom-4 left-4 flex gap-4 rounded-2xl bg-surface px-5 py-3.5 shadow-lift sm:left-8">
              {ini.facts.slice(0, 2).map((f) => (
                <div key={f.label}>
                  <p className="tnum text-lg font-semibold text-ink">{f.value}</p>
                  <p className="text-[0.6rem] uppercase tracking-[0.12em] text-muted">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {ini.partnerLogos && ini.partnerLogos.length > 0 && (
        <div className="border-b border-line bg-surface">
          <div className="shell flex items-center justify-between gap-4 py-6 sm:gap-8 sm:py-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ini.partnerLogos[0].src}
              alt={ini.partnerLogos[0].alt}
              className="h-16 w-auto max-w-[44%] object-contain sm:h-24"
            />
            <p className="hidden text-center text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted sm:block">
              A unit of Anandam Charitable Trust · Supported by our CSR partner
            </p>
            {ini.partnerLogos[1] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ini.partnerLogos[1].src}
                alt={ini.partnerLogos[1].alt}
                className="h-7 w-auto max-w-[32%] object-contain sm:h-10"
              />
            )}
          </div>
        </div>
      )}

      <div className="shell grid gap-12 py-16 lg:grid-cols-[1fr_340px] lg:py-20">
        <div className="min-w-0">
          <div className="prose-anandam max-w-[68ch]">
            {ini.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.08rem] leading-relaxed text-ink" : "text-[1.02rem] leading-relaxed"}>
                {p}
              </p>
            ))}
          </div>

          <section className="mt-14" aria-labelledby="what-we-do">
            <Eyebrow>What the initiative does</Eyebrow>
            <h2 id="what-we-do" className="display mt-4 text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)]">
              {ini.servicesTitle ?? "Six things that happen every day."}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ini.services.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-line bg-surface p-5">
                  <span className="tnum text-xs font-semibold" style={{ color: ini.theme.accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{s.text}</p>
                </div>
              ))}
            </div>
          </section>

          {ini.overview && (
            <section className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Programme overview">
              {ini.overview.map((item) => (
                <div key={item.title} className="rounded-2xl p-6" style={{ background: ini.theme.tint }}>
                  <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em]" style={{ color: ini.theme.accent }}>
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                </div>
              ))}
            </section>
          )}

          {ini.quote && (
            <blockquote className="my-14 rounded-[16px] border-l-4 p-7 sm:p-9" style={{ borderColor: ini.theme.accent, background: ini.theme.tint }}>
              <Icon name="quote" size={28} style={{ color: ini.theme.accent }} />
              <p className="serif mt-3 text-[1.5rem] leading-snug text-ink sm:text-[1.8rem]">{ini.quote.text}</p>
              <footer className="mt-4 text-sm">
                <span className="font-semibold text-ink">{ini.quote.by}</span>
                <span className="text-muted"> · {ini.quote.role}</span>
              </footer>
            </blockquote>
          )}

          <section className="mt-14" aria-labelledby="programmes">
            <Eyebrow>Programmes</Eyebrow>
            <h2 id="programmes" className="display mt-4 text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)]">
              {routeCount} routes into the work.
            </h2>
            <div className="mt-8 space-y-4">
              {ini.programs.map((p, i) => (
                <Reveal key={p.slug}>
                  <Link
                    href={`/initiatives/${ini.slug}/${p.slug}`}
                    className="group grid gap-0 overflow-hidden rounded-[16px] border border-line bg-surface sm:grid-cols-[200px_1fr]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={400}
                      height={300}
                      loading="lazy"
                      className="h-40 w-full object-cover sm:h-full"
                    />
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-muted">
                          Programme {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 font-semibold text-ink group-hover:text-royal">{p.name}</h3>
                        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-body">{p.summary}</p>
                      </div>
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition-transform group-hover:translate-x-1"
                        style={{ background: ini.theme.accent }}
                      >
                        <Icon name="arrow" size={17} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          {ini.impact && (
            <section
              className="mt-14 overflow-hidden rounded-[16px] px-6 py-9 text-white sm:px-9"
              style={{ background: ini.theme.deep }}
              aria-label={ini.impact.title}
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em]" style={{ color: ini.theme.tint }}>
                {ini.impact.title}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
                {ini.impact.items.map((item) => (
                  <div key={item.label}>
                    <dt className="sr-only">{item.label}</dt>
                    <dd>
                      <span className="tnum block text-[clamp(1.6rem,1.2rem+1.6vw,2.2rem)] font-semibold leading-none text-gold">
                        {item.value}
                      </span>
                      <span className="mt-2 block text-xs leading-snug text-white/80">{item.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="mt-14" aria-labelledby="gallery">
            <Eyebrow>In pictures</Eyebrow>
            <h2 id="gallery" className="display mt-4 text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)]">
              A look inside.
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {ini.gallery.map((g) => (
                <figure key={g.src + g.alt} className="overflow-hidden rounded-[16px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.alt} width={600} height={450} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </figure>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              Photographs of the Home for senior citizens, the education centre, the special school, the medical
              centre, the Goshala and this initiative were supplied by Anandam Trust; other images are illustrative. Names
              are withheld unless the person agrees.
            </p>
          </section>

          {ini.faqs.length > 0 && (
            <section className="mt-14" aria-labelledby="faq">
              <Eyebrow>Questions</Eyebrow>
              <h2 id="faq" className="display mt-4 text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)]">
                What people ask first.
              </h2>
              <div className="mt-6">
                <FaqList items={ini.faqs} />
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {askDonation ? (
            <div className="rounded-[16px] border border-line bg-surface p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">What it costs</p>
              <h2 className="mt-2 text-lg font-semibold text-ink">Fund a real, finite thing.</h2>
              <ul className="mt-4 space-y-3">
                {ini.tiers.map((t) => (
                  <li key={t.amount} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                    <span className="tnum shrink-0 text-sm font-semibold" style={{ color: ini.theme.accent }}>
                      {t.amount}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{t.label}</span>
                      <span className="block text-xs leading-relaxed text-muted">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/donate"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
                style={{ background: ini.theme.accent }}
              >
                Donate to this initiative <Icon name="heart" size={15} />
              </Link>
              <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
                Amounts are indicative. The Trust confirms exact utilisation on request.
              </p>
            </div>
          ) : (
            <div className="rounded-[16px] border border-line bg-surface p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">How it is funded</p>
              <h2 className="mt-2 text-lg font-semibold text-ink">Training is free for every woman.</h2>
              <p className="mt-3 text-sm leading-relaxed text-body">
                The initiative runs on its CSR partner's funding and the Trust's own resources, so it does not take individual donations.
              </p>
            </div>
          )}

          {ini.contact && (
            <div className="mb-4 rounded-[16px] border border-line bg-surface p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Programme contact</p>
              <p className="mt-2 font-semibold text-ink">{ini.contact.name}</p>
              <a href={`tel:+91${ini.contact.phone}`} className="tnum mt-1 flex items-center gap-2 text-sm font-semibold text-royal hover:text-ink">
                <Icon name="phone" size={15} /> {ini.contact.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
              </a>
              <p className="mt-3 text-xs leading-relaxed text-muted">{ini.contact.address}</p>
              {ini.contact.note && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.68rem] font-semibold" style={{ background: ini.theme.tint, color: ini.theme.deep }}>
                  <Icon name="shield" size={13} /> {ini.contact.note}
                </p>
              )}
            </div>
          )}

          <div className="mt-4 rounded-[16px] border border-line bg-paper p-6">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Talk to someone</p>
            <div className="mt-3 space-y-3 text-sm">
              {Object.entries(site.contacts).map(([key, people]) =>
                key === "corporate" || (key === "donations" && !askDonation) ? null : (
                  <div key={key}>
                    <p className="text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                      {key === "donations" ? "Donations" : "Admissions"}
                    </p>
                    {people.map((p) => (
                      <a key={p.phone} href={`tel:+91${p.phone}`} className="mt-1 flex items-center justify-between gap-2 text-ink hover:text-royal">
                        <span>{p.name}</span>
                        <span className="tnum text-xs font-semibold">{p.phone}</span>
                      </a>
                    ))}
                  </div>
                ),
              )}
            </div>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`${ini.name} — enquiry`)}`}
              className="mt-4 flex items-center gap-2 text-sm font-semibold text-royal hover:text-ink"
            >
              <Icon name="mail" size={15} /> Email the office
            </a>
          </div>
        </aside>
      </div>

      <section className="bg-surface py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Keep exploring</Eyebrow>
              <h2 className="display mt-3 text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)]">Other initiatives on the campus.</h2>
            </div>
            <ArrowLink href="/initiatives">All seven</ArrowLink>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/initiatives/${o.slug}`}
                className="group flex items-start gap-3 rounded-[16px] border border-line bg-paper p-5 transition-all hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: o.theme.tint, color: o.theme.accent }}>
                  <Icon name={o.icon} size={19} />
                </span>
                <span>
                  <span className="block font-semibold text-ink group-hover:text-royal">{o.cardName}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">{o.kicker}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Note>Anandam operates one campus. It has no branches and does not authorise agents to collect donations.</Note>
          </div>
        </div>
      </section>

      {askDonation && (
        <CtaBand
          title={`Keep ${ini.cardName.toLowerCase()} running this month.`}
          text="A monthly gift lets the Trust plan meals, medicines and materials instead of reacting to a shortfall."
          secondary={{ href: "/get-involved", label: "Volunteer instead" }}
        />
      )}
    </>
  );
}
