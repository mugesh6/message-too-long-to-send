import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/site/Icon";
import { ArrowLink, Breadcrumbs, CtaBand, Eyebrow } from "@/components/site/Bits";
import { getInitiative, initiatives } from "@/content/initiatives";
import { ORG } from "@/content/site";

type Params = { slug: string; program: string };

export function generateStaticParams() {
  return initiatives.flatMap((i) => i.programs.map((p) => ({ slug: i.slug, program: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, program } = await params;
  const ini = getInitiative(slug);
  const prog = ini?.programs.find((p) => p.slug === program);
  if (!ini || !prog) return { title: "Programme not found" };
  return {
    title: `${prog.name} — ${ini.cardName}`,
    description: prog.summary,
    alternates: { canonical: `/initiatives/${ini.slug}/${prog.slug}` },
  };
}

export default async function ProgramPage({ params }: { params: Promise<Params> }) {
  const { slug, program } = await params;
  const ini = getInitiative(slug);
  const prog = ini?.programs.find((p) => p.slug === program);
  if (!ini || !prog) notFound();

  const idx = ini.programs.findIndex((p) => p.slug === prog.slug);
  const prev = ini.programs[(idx - 1 + ini.programs.length) % ini.programs.length];
  const next = ini.programs[(idx + 1) % ini.programs.length];

  return (
    <>
      <section style={{ background: ini.theme.tint }}>
        <div className="shell py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { href: "/initiatives", label: "Initiatives" },
              { href: `/initiatives/${ini.slug}`, label: ini.cardName },
              { label: prog.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em]" style={{ color: ini.theme.accent }}>
                {ini.cardName} · programme {String(idx + 1).padStart(2, "0")}
              </p>
              <h1 className="display mt-4 text-[clamp(2rem,1.25rem+2.8vw,3.5rem)]">{prog.name}</h1>
              <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-body">{prog.summary}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={prog.image}
              alt={prog.imageAlt}
              width={900}
              height={640}
              className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-lift"
            />
          </div>
        </div>
      </section>

      <div className="shell grid gap-12 py-16 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="prose-anandam">
            {prog.paragraphs
              .filter((p) => p !== prog.summary)
              .map((p, i) => (
                <p key={i} className={i === 0 ? "text-[1.1rem] leading-relaxed text-ink" : undefined}>
                  {p}
                </p>
              ))}
          </div>

          {prog.highlights.length > 0 && (
            <section className="mt-12" aria-labelledby="highlights">
              <Eyebrow>In practice</Eyebrow>
              <h2 id="highlights" className="display mt-3 text-2xl">
                What that includes
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {prog.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-sm text-body">
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
                      style={{ background: ini.theme.accent }}
                    >
                      <Icon name="check" size={12} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {prog.highlights.length === 0 && ini.overview && (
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

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Link
              href={`/initiatives/${ini.slug}/${prev.slug}`}
              className="group rounded-[16px] border border-line bg-surface p-5 transition-colors hover:bg-paper"
            >
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <Icon name="arrowLeft" size={14} /> Previous programme
              </span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-royal">{prev.name}</span>
            </Link>
            <Link
              href={`/initiatives/${ini.slug}/${next.slug}`}
              className="group rounded-[16px] border border-line bg-surface p-5 text-right transition-colors hover:bg-paper"
            >
              <span className="flex items-center justify-end gap-1.5 text-xs text-muted">
                Next programme <Icon name="arrow" size={14} />
              </span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-royal">{next.name}</span>
            </Link>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">This initiative</p>
            <h2 className="mt-2 font-semibold text-ink">{ini.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">{ini.short}</p>
            <dl className="mt-4 space-y-2 border-t border-line pt-4">
              {ini.facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="tnum font-semibold text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/initiatives/${ini.slug}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
              style={{ background: ini.theme.accent }}
            >
              All programmes <Icon name="arrow" size={15} />
            </Link>
          </div>
          <div className="rounded-[16px] border border-line bg-paper p-6">
            <p className="text-sm font-semibold text-ink">{ini.contact ? "Programme contact" : "Ask about this programme"}</p>
            {ini.contact && <p className="mt-1 text-sm text-ink">{ini.contact.name}</p>}
            <a href={`tel:+91${(ini.contact?.phone ?? ORG.landline).replace(/-/g, "")}`} className="mt-2 flex items-center gap-2 text-sm text-royal hover:text-ink">
              <Icon name="phone" size={15} /> {ini.contact ? ini.contact.phone : ORG.landline}
            </a>
            <a href={`mailto:${ORG.email}`} className="mt-1 flex items-center gap-2 break-all text-sm text-royal hover:text-ink">
              <Icon name="mail" size={15} /> {ORG.email}
            </a>
            {ini.donations !== false && (
              <ArrowLink href="/donate" className="mt-4">
                Fund this work
              </ArrowLink>
            )}
          </div>
        </aside>
      </div>

      {ini.donations !== false && (
        <CtaBand
          title={`Help ${prog.name.toLowerCase()} this month.`}
          text={`A gift to ${ini.cardName} is spent on the things this programme actually needs.`}
        />
      )}
    </>
  );
}
