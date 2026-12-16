"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { Logo } from "./Logo";
import type { SiteConfig } from "@/lib/cms/types";
import { initiatives } from "@/content/initiatives";

const primary = [
  { href: "/about", label: "About" },
  { href: "/team", label: "Our Team" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/impact", label: "Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/newsletters", label: "Newsletter" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ site }: { site: SiteConfig }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setDrawer(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setDrawer(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  }
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setMega(false), 160);
  }
  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
  }

  const isActive = (href: string) => href !== "/" && pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div
        role="complementary"
        aria-label="Contact details and language"
        inert={drawer ? true : undefined}
        className="hidden bg-ink text-[#c8d3e2] lg:block"
      >
        <div className="shell flex h-9 items-center justify-between text-[0.72rem] tracking-wide">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Icon name="pin" size={13} /> Ambattur, Chennai 600053
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="clock" size={13} /> Mon–Sat, 10.00 AM – 5.00 PM
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a className="flex items-center gap-1.5 hover:text-gold" href={`tel:+91${site.landline.replace(/-/g, "")}`}>
              <Icon name="phone" size={13} /> {site.landline}
            </a>
            <a className="flex items-center gap-1.5 hover:text-gold" href={`mailto:${site.email}`}>
              <Icon name="mail" size={13} /> {site.email}
            </a>
            <span className="h-3 w-px bg-white/20" />
            <LanguageMenu site={site} />
          </div>
        </div>
      </div>

      <header
        inert={drawer ? true : undefined}
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled ? "border-line bg-paper" : "border-transparent bg-paper"
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Logo logo={site.logo} />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 min-[1320px]:flex">
            {primary.map((item) =>
              item.href === "/initiatives" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                  onFocus={openMega}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setMega(false);
                  }}
                >
                  <Link
                    href="/initiatives"
                    aria-expanded={mega}
                    aria-controls="initiatives-mega"
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setMega(true);
                        document.getElementById("mega-first")?.focus();
                      }
                    }}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-2 text-[0.84rem] font-medium transition-colors 2xl:px-3.5 2xl:text-[0.86rem] ${
                      isActive(item.href) ? "text-royal" : "text-ink hover:bg-ink/5"
                    }`}
                  >
                    {item.label}
                    <Icon name="chevron" size={14} className={`transition-transform ${mega ? "rotate-180" : ""}`} />
                  </Link>
                  {mega && <MegaMenu onPick={() => setMega(false)} />}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-full px-2.5 py-2 text-[0.84rem] font-medium transition-colors 2xl:px-3.5 2xl:text-[0.86rem] ${
                    isActive(item.href) ? "text-royal" : "text-ink hover:bg-ink/5"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search the site"
              aria-expanded={searchOpen}
              className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
            >
              <Icon name="search" size={19} />
            </button>
            <Link
              href="/donate"
              className="hidden items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-0.5 hover:bg-[#ffc74f] sm:inline-flex"
            >
              Donate <Icon name="heart" size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-expanded={drawer}
              className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-ink/5"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-line bg-paper">
            <form onSubmit={submitSearch} className="shell flex items-center gap-3 py-4" role="search">
              <Icon name="search" size={20} className="text-muted" />
              <label htmlFor="site-search" className="sr-only">
                Search Anandam
              </label>
              <input
                ref={searchRef}
                id="site-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search initiatives, stories, news…"
                className="h-11 flex-1 bg-transparent text-ink outline-none placeholder:text-muted/80"
              />
              <button type="submit" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
                aria-label="Close search"
              >
                <Icon name="close" size={20} />
              </button>
            </form>
          </div>
        )}
      </header>

      {drawer && <MobileDrawer site={site} onClose={() => setDrawer(false)} />}
    </>
  );
}

function LanguageMenu({ site }: { site: SiteConfig }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full px-2 py-1 text-[#c8d3e2] hover:text-gold"
      >
        English <Icon name="chevron" size={12} />
      </button>
      {open && (
        <div className="absolute right-0 top-8 z-50 w-64 rounded-2xl border border-line bg-surface p-2 text-ink shadow-lift">
          <span className="block rounded-xl bg-ink/5 px-3 py-2 text-sm font-semibold">English</span>
          <span className="mt-1 block rounded-xl px-3 py-2 text-sm text-muted">
            தமிழ் <span className="ml-1 text-xs">— translation in progress</span>
          </span>
          <p className="px-3 pb-1 pt-2 text-[0.7rem] leading-snug text-muted">
            Tamil pages are being prepared with the Trust. Call {site.landline} for Tamil assistance.
          </p>
        </div>
      )}
    </div>
  );
}

function MegaMenu({ onPick }: { onPick: () => void }) {
  return (
    <div
      id="initiatives-mega"
      className="absolute left-1/2 top-[calc(100%+10px)] w-[min(760px,92vw)] -translate-x-1/2 rounded-3xl border border-line bg-surface p-3 shadow-lift"
    >
      <div className="grid grid-cols-2 gap-1">
        {initiatives.map((ini, i) => (
          <Link
            key={ini.slug}
            id={i === 0 ? "mega-first" : undefined}
            href={`/initiatives/${ini.slug}`}
            onClick={onPick}
            className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-paper"
          >
            <span
              className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl"
              style={{ background: ini.theme.tint, color: ini.theme.accent }}
            >
              <Icon name={ini.icon} size={18} />
            </span>
            <span className="block min-w-0">
              <span className="block text-sm font-semibold text-ink">{ini.cardName}</span>
              <span className="mt-0.5 block text-xs leading-snug text-muted">{ini.kicker}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white">
        <span className="text-sm">
          <span className="font-semibold">Seven initiatives, one campus.</span>{" "}
          <span className="text-white/85">See how the work fits together.</span>
        </span>
        <Link href="/initiatives" onClick={onPick} className="flex items-center gap-1 text-sm font-semibold text-gold">
          Overview <Icon name="arrow" size={15} />
        </Link>
      </div>
    </div>
  );
}

function MobileDrawer({ onClose, site }: { onClose: () => void; site: SiteConfig }) {
  const [openIni, setOpenIni] = useState(false);
  return (
    <div className="fixed inset-0 z-[60]">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-[min(420px,92vw)] flex-col overflow-y-auto bg-paper"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo logo={site.logo} />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
          >
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-4 py-4">
          <Link href="/" onClick={onClose} className="block rounded-xl px-3 py-3 text-lg font-medium text-ink">
            Home
          </Link>
          <button
            onClick={() => setOpenIni((v) => !v)}
            aria-expanded={openIni}
            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-lg font-medium text-ink"
          >
            Initiatives <Icon name="chevron" size={18} className={openIni ? "rotate-180" : ""} />
          </button>
          {openIni && (
            <div className="mb-2 ml-3 border-l border-line pl-3">
              {initiatives.map((ini) => (
                <Link
                  key={ini.slug}
                  href={`/initiatives/${ini.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-[0.95rem] text-body"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: ini.theme.accent }} />
                  {ini.cardName}
                </Link>
              ))}
            </div>
          )}
          {primary
            .filter((p) => p.href !== "/initiatives")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="block rounded-xl px-3 py-3 text-lg font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
          <div className="mt-4 grid gap-2 px-1">
            <Link
              href="/donate"
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-semibold text-ink"
            >
              Donate <Icon name="heart" size={17} />
            </Link>
            <a
              href={`tel:+91${site.landline.replace(/-/g, "")}`}
              className="flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3.5 font-semibold text-ink"
            >
              <Icon name="phone" size={17} /> {site.landline}
            </a>
          </div>
        </nav>
        <p className="border-t border-line px-6 py-4 text-xs leading-relaxed text-muted">
          Free home for senior citizens · No branches · Ambattur, Chennai 600053
        </p>
      </div>
    </div>
  );
}
