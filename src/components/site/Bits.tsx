import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "ink" | "light" }) {
  const color = tone === "gold" ? "text-gold-deep" : tone === "light" ? "text-[#d5deeb]" : "text-royal";
  return (
    <p className={`flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] ${color}`}>
      <span className={`h-px w-7 ${tone === "gold" ? "bg-gold" : tone === "light" ? "bg-[#d5deeb]/50" : "bg-royal/40"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="display mt-4 text-[clamp(1.9rem,1.2rem+2.2vw,3rem)]">{title}</h2>
        {intro && <p className="mt-4 text-[1.02rem] leading-relaxed text-body">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold text-royal transition-colors hover:text-ink ${className}`}
    >
      {children}
      <span className="grid h-7 w-7 place-items-center rounded-full border border-current/25 transition-transform group-hover:translate-x-1">
        <Icon name="arrow" size={14} />
      </span>
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-royal">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-line">
              /
            </span>
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="hover:text-royal">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-body">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  tint = "#e5f2ff",
  accent = "#254a91",
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumbs: { href?: string; label: string }[];
  tint?: string;
  accent?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden" style={{ background: tint }}>
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: accent }}
        aria-hidden="true"
      />
      <div className="shell relative grid gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-16">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-8 flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em]" style={{ color: accent }}>
            <span className="h-px w-7" style={{ background: accent }} aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="display mt-4 max-w-[20ch] text-[clamp(2.2rem,1.3rem+3.4vw,4rem)]">{title}</h1>
          {intro && <div className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-body">{intro}</div>}
          {children && <div className="mt-7">{children}</div>}
        </div>
        {image && (
          <div className="relative">
            <div
              className="absolute -left-3 -top-3 hidden h-full w-full rounded-[16px] border-2 lg:block"
              style={{ borderColor: accent }}
              aria-hidden="true"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={imageAlt ?? ""}
              width={900}
              height={640}
              className="relative aspect-[4/3] w-full rounded-[16px] object-cover shadow-lift"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow = "Every contribution counts",
  title = "Small acts. Shared strength.",
  text = "Your gift keeps the kitchen running, the clinic open and the tuition centre free.",
  primary = { href: "/donate", label: "Donate now" },
  secondary = { href: "/get-involved", label: "Other ways to help" },
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="shell py-16 lg:py-20">
      <div className="relative overflow-hidden rounded-[16px] bg-ink px-6 py-12 text-white sm:px-12 lg:px-16">
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h2 className="display mt-4 max-w-[22ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.2rem)] text-white">{title}</h2>
            <p className="mt-4 max-w-lg text-[#e3e9f2]">{text}</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link
              href={primary.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              {primary.label} <Icon name="arrow" size={17} />
            </Link>
            <Link
              href={secondary.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { FaqList } from "./FaqList";

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-2.5 rounded-xl border border-line bg-surface/60 px-4 py-3 text-xs leading-relaxed text-muted">
      <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-royal" />
      <span>{children}</span>
    </p>
  );
}
