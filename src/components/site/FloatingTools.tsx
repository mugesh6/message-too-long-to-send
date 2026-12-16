"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import type { SiteConfig } from "@/lib/cms/types";

type Panel = "a11y" | null;

export default function FloatingTools({ site }: { site: SiteConfig }) {
  const [showTop, setShowTop] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [scale, setScale] = useState(1);
  const [contrast, setContrast] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [musicNotice, setMusicNotice] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -55% 0px",
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--font-scale", String(scale));
  }, [scale]);
  useEffect(() => {
    document.documentElement.classList.toggle("hc", contrast);
  }, [contrast]);
  useEffect(() => {
    document.body.style.textDecoration = underline ? "underline" : "";
    document.body.style.textDecorationColor = "rgba(37,74,145,0.5)";
    return () => {
      document.body.style.textDecoration = "";
    };
  }, [underline]);

  useEffect(() => {
    if (panel) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  return (
    <>
      <div
        role="region"
        aria-label="Quick contact and reading tools"
        className={`fixed bottom-4 right-3 z-40 flex flex-row items-center gap-2 transition-all duration-300 sm:bottom-6 sm:right-5 sm:flex-col sm:items-end ${
          atFooter ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {showTop && (
          <a
            href="#main"
            aria-label="Back to top"
            className="hidden h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-transform hover:-translate-y-0.5 sm:grid"
          >
            <Icon name="arrowUp" size={18} />
          </a>
        )}
        <button
          type="button"
          onClick={() => setMusicNotice((v) => !v)}
          aria-label="Background music — not yet available"
          className="relative hidden h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-transform hover:-translate-y-0.5 sm:grid"
        >
          <Icon name="music" size={18} />
        </button>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Anandam Trust, I found you on the website.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Anandam on WhatsApp"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lift transition-transform hover:-translate-y-0.5"
        >
          <Icon name="whatsapp" size={23} />
        </a>
        <a
          href={`tel:+91${site.landline.replace(/-/g, "")}`}
          aria-label={`Call the Trust on ${site.landline}`}
          className="hidden h-12 w-12 place-items-center rounded-full bg-royal text-white shadow-lift transition-transform hover:-translate-y-0.5 sm:grid"
        >
          <Icon name="phone" size={20} />
        </a>
        <button
          type="button"
          onClick={() => setPanel("a11y")}
          aria-label="Accessibility options"
          aria-haspopup="dialog"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <Icon name="eye" size={19} />
        </button>
        <Link
          href="/donate"
          aria-label="Donate now"
          className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-lift ring-4 ring-paper transition-transform hover:-translate-y-0.5 sm:hidden"
        >
          <Icon name="heart" size={24} />
        </Link>
      </div>

      {musicNotice && (
        <div
          role="status"
          className="fixed bottom-24 right-4 z-40 w-64 rounded-2xl border border-line bg-surface p-4 text-xs leading-relaxed text-body shadow-lift sm:right-6"
        >
          <strong className="block text-sm text-ink">Background music is not live yet.</strong>
          The Trust is choosing a licensed track. Nothing will auto-play on this site. You can close this note.
        </div>
      )}

      {panel === "a11y" && (
        <div className="fixed inset-0 z-[70] grid place-items-end sm:place-items-center">
          <button className="absolute inset-0 bg-ink/40" aria-label="Close accessibility options" onClick={() => setPanel(null)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-title"
            className="relative m-3 w-full max-w-sm rounded-3xl border border-line bg-surface p-6 shadow-lift sm:m-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="a11y-title" className="text-lg font-semibold text-ink">
                  Reading options
                </h2>
                <p className="mt-1 text-xs text-muted">These settings stay while you browse this page.</p>
              </div>
              <button
                ref={closeRef}
                onClick={() => setPanel(null)}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-ink/5"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-line px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Icon name="type" size={17} /> Text size
                </span>
                <span className="flex items-center gap-1">
                  <button
                    onClick={() => setScale((s) => Math.max(0.9, +(s - 0.1).toFixed(1)))}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-paper"
                    aria-label="Decrease text size"
                  >
                    <Icon name="minus" size={15} />
                  </button>
                  <span className="w-10 text-center text-xs tnum text-muted">{Math.round(scale * 100)}%</span>
                  <button
                    onClick={() => setScale((s) => Math.min(1.3, +(s + 0.1).toFixed(1)))}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-paper"
                    aria-label="Increase text size"
                  >
                    <Icon name="plus" size={15} />
                  </button>
                </span>
              </div>

              <Toggle
                label="High contrast"
                icon="contrast"
                checked={contrast}
                onChange={() => setContrast((v) => !v)}
              />
              <Toggle
                label="Underline all links"
                icon="arrow"
                checked={underline}
                onChange={() => setUnderline((v) => !v)}
              />
              <button
                onClick={() => {
                  setScale(1);
                  setContrast(false);
                  setUnderline(false);
                }}
                className="w-full rounded-full border border-line px-4 py-3 text-sm font-medium text-ink hover:bg-paper"
              >
                Reset to default
              </button>
            </div>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-muted">
              Keyboard: Tab to move, Enter to open, Escape to close. This site also honours your system&apos;s reduced-motion
              setting.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function Toggle({
  label,
  icon,
  checked,
  onChange,
}: {
  label: string;
  icon: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-center justify-between rounded-2xl border border-line px-4 py-3 text-left hover:bg-paper"
    >
      <span className="flex items-center gap-2 text-sm font-medium text-ink">
        <Icon name={icon} size={17} /> {label}
      </span>
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-royal" : "bg-line"}`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[22px]" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}
