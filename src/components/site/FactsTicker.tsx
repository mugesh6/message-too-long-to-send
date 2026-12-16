"use client";

import { useEffect, useState } from "react";

export default function FactsTicker({ facts }: { facts: string[] }) {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (facts.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % facts.length), 6000);
    return () => window.clearInterval(timer);
  }, [facts.length]);

  if (still) {
    return (
      <div className="border-y border-line bg-surface">
        <ul className="shell flex flex-wrap justify-center gap-x-7 gap-y-1.5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
          {facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <span className="text-gold" aria-hidden="true">
                ✦
              </span>
              {fact}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="relative isolate z-0 border-y border-line bg-surface">
      <div className="shell">
        <p
          key={index}
          className="fact-item flex items-center justify-center gap-2.5 py-2.5 text-center text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted"
        >
          <span className="text-gold" aria-hidden="true">
            ✦
          </span>
          <span>{facts[index]}</span>
        </p>
      </div>
    </div>
  );
}
