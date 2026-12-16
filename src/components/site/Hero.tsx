"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { Parallax } from "./Motion";

export type Slide = {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  accentWord: string;
  body: string;
  href: string;
  cta: string;
};

export default function Hero({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (!playing || reduced) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [playing, reduced, slides.length]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Anandam Trust in pictures"
      className="relative isolate overflow-hidden bg-ink text-white"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onPointerDown={(e) => {
        touchX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (touchX.current === null) return;
        const dx = e.clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <Parallax strength={46} className="absolute inset-x-0 -top-[7%] h-[114%]">
        {slides.map((s, i) => (
          <div
            key={s.image}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.image}
              alt={s.alt}
              className={`h-full w-full object-cover ${i === index && !reduced ? "kenburns" : ""}`}
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i === 0 ? "eager" : "lazy"}
              width={1920}
              height={1080}
            />
          </div>
        ))}
      </Parallax>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(115%_100%_at_0%_100%,rgba(9,24,43,0.66)_0%,rgba(9,24,43,0.3)_38%,rgba(9,24,43,0)_64%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(9,24,43,0.45)_0%,rgba(9,24,43,0.12)_26%,rgba(9,24,43,0)_48%)]" />

      <div className="shell relative flex min-h-[min(86vh,760px)] flex-col justify-end pb-10 pt-20 sm:pb-12 lg:min-h-[720px] lg:pb-14">
        <div className="max-w-[46rem]">
          <p className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold [text-shadow:0_1px_2px_rgba(9,24,43,0.7)]">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {slide.kicker}
          </p>
          <h1 className="display mt-6 text-[clamp(2.6rem,1.4rem+4.6vw,5.2rem)] text-white [text-shadow:0_1px_3px_rgba(9,24,43,0.55),0_6px_28px_rgba(9,24,43,0.6)]">
            {slide.title}{" "}
            <span className="relative inline-block text-gold">
              {slide.accentWord}
              <svg
                viewBox="0 0 300 18"
                className="absolute -bottom-2 left-0 h-3 w-full text-gold/70"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path d="M2 12C60 4 140 16 298 6" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-white [text-shadow:0_1px_3px_rgba(9,24,43,0.85),0_2px_14px_rgba(9,24,43,0.8)] sm:text-lg">{slide.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#ffc74f]"
            >
              {slide.cta} <Icon name="arrow" size={17} />
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Icon name="heart" size={16} /> Donate
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <dl className="grid grid-cols-3 gap-5 sm:gap-10">
            {[
              ["35 yrs", "of service"],
              ["220+", "elders at home"],
              ["7", "initiatives of care"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="tnum text-xl font-semibold text-gold sm:text-2xl">{v}</dd>
                <dd className="mt-0.5 text-[0.7rem] uppercase tracking-[0.14em] text-[#e3eaf4]">{l}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="tnum text-xs text-[#e3eaf4]" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex min-w-0 flex-1 flex-wrap gap-1" role="tablist" aria-label="Choose a slide">
              {slides.map((s, i) => (
                <button
                  key={s.image}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${s.title} ${s.accentWord}`}
                  onClick={() => setIndex(i)}
                  className="group grid h-6 min-w-6 place-items-center px-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      i === index ? "w-8 bg-gold" : "w-3.5 bg-white/30 group-hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="ml-auto flex gap-1.5">
              <button
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name="arrowLeft" size={17} />
              </button>
              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name={playing ? "pause" : "play"} size={16} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next slide"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name="arrow" size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
