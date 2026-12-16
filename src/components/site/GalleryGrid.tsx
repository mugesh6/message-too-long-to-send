"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import type { GalleryItem } from "@/content/stories";

const categories = ["All", "Home", "Education", "Health", "Women", "Goshala", "Campus"] as const;

const TRUST_PHOTO = /^\/stock\/(?:banners|home|education|special|women|goshala)-|^\/generated\/campus-garden/;
const STOCK_EXCEPTIONS = new Set(["/stock/medical-camp.jpg"]);

function creditFor(src: string) {
  return TRUST_PHOTO.test(src) && !STOCK_EXCEPTIONS.has(src) ? "photograph from Anandam Trust" : "illustrative image";
}

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(() => (cat === "All" ? items : items.filter((i) => i.category === cat)), [cat, items]);
  const current = open !== null ? filtered[open] : null;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % filtered.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, filtered.length]);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs by programme">
        {categories.map((c) => {
          const count = c === "All" ? items.length : items.filter((i) => i.category === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                setOpen(null);
              }}
              aria-pressed={cat === c}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                cat === c ? "border-ink bg-ink text-white" : "border-line bg-surface text-body hover:border-royal/50"
              }`}
            >
              {c} <span className="tnum ml-0.5 text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-xs text-muted">
        Showing {filtered.length} of {items.length} photographs
      </p>

      <div className="mt-6 columns-1 gap-3 sm:columns-2 lg:columns-3 [&>*]:mb-3">
        {filtered.map((g, i) => (
          <button
            key={g.src + i}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[16px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
            aria-label={`Open photograph: ${g.caption}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={g.src}
              alt={g.alt}
              width={800}
              height={g.span === "tall" ? 1000 : 600}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                g.span === "tall" ? "aspect-[3/4]" : g.span === "wide" ? "aspect-[4/3]" : "aspect-square"
              }`}
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent p-4 pt-12 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {g.caption}
              <Icon name="plus" size={16} />
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-ink/95 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={current.caption}>
          <div className="flex items-center justify-between text-white">
            <p className="text-xs uppercase tracking-[0.14em] text-white/60">
              {current.category} · {(open ?? 0) + 1} / {filtered.length}
            </p>
            <button
              onClick={() => setOpen(null)}
              autoFocus
              aria-label="Close photograph"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:border-gold hover:text-gold"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-3">
            <button
              onClick={() => setOpen((o) => (o === null ? o : (o - 1 + filtered.length) % filtered.length))}
              aria-label="Previous photograph"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white hover:border-gold hover:text-gold"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} className="max-h-full max-w-full rounded-lg object-contain" />
            <button
              onClick={() => setOpen((o) => (o === null ? o : (o + 1) % filtered.length))}
              aria-label="Next photograph"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white hover:border-gold hover:text-gold"
            >
              <Icon name="arrow" size={18} />
            </button>
          </div>
          <p className="mx-auto max-w-2xl pb-1 text-center text-sm text-white/80">
            {current.caption} <span className="text-white/40">— {creditFor(current.src)}</span>
          </p>
        </div>
      )}
    </>
  );
}
