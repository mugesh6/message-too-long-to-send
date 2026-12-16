"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Icon from "./Icon";

type Wing = {
  slug: string;
  name: string;
  kicker: string;
  short: string;
  icon: string;
  image: string;
  imageAlt: string;
  tint: string;
  accent: string;
  programs: number;
  tier?: string;
};

export default function WingsHub({ wings }: { wings: Wing[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const w = wings[active];

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % wings.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + wings.length) % wings.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = wings.length - 1;
    if (next !== i) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      <div>
        <div role="tablist" aria-label="Seven initiatives of care" aria-orientation="vertical" className="flex flex-col">
          {wings.map((wing, i) => {
            const selected = i === active;
            return (
              <button
                key={wing.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`wing-tab-${wing.slug}`}
                aria-selected={selected}
                aria-controls={`wing-panel-${wing.slug}`}
                tabIndex={selected ? 0 : -1}
                onKeyDown={(e) => onKey(e, i)}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group flex items-center gap-4 border-b border-line px-2 py-4 text-left transition-colors first:border-t ${
                  selected ? "bg-white/60" : "hover:bg-white/35"
                }`}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-105"
                  style={{ background: wing.tint, color: wing.accent }}
                >
                  <Icon name={wing.icon} size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[0.95rem] font-semibold ${selected ? "text-ink" : "text-body"}`}>
                    {wing.name}
                  </span>
                  <span className="block truncate text-xs text-muted">{wing.kicker}</span>
                </span>
                <Icon
                  name="arrow"
                  size={17}
                  className={`shrink-0 transition-all ${selected ? "translate-x-0 text-ink opacity-100" : "-translate-x-1 opacity-0"}`}
                />
              </button>
            );
          })}
        </div>
        <p className="mt-5 text-xs text-muted">
          Use the arrow keys to move between initiatives. Seven programmes, one campus in Ambattur.
        </p>
      </div>

      <div
        role="tabpanel"
        id={`wing-panel-${w.slug}`}
        aria-labelledby={`wing-tab-${w.slug}`}
        className="relative overflow-hidden rounded-[16px] border border-line bg-surface shadow-soft"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={w.image} src={w.image} alt={w.imageAlt} width={960} height={600} className="h-full w-full object-cover" />
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em]"
            style={{ background: w.tint, color: w.accent }}
          >
            {w.kicker}
          </span>
        </div>
        <div className="p-6 sm:p-8">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">{w.name}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{w.short}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/initiatives/${w.slug}`}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: w.accent }}
            >
              Explore this initiative <Icon name="arrow" size={15} />
            </Link>
            {w.tier && (
              <Link href="/donate" className="text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-royal">
                Fund it from {w.tier}
              </Link>
            )}
          </div>
          <p className="mt-4 text-xs text-muted">
            {w.programs} programme{w.programs === 1 ? "" : "s"} · {w.tier ? "Photos illustrative" : "Photographs from the initiative"}
          </p>
        </div>
      </div>
    </div>
  );
}
