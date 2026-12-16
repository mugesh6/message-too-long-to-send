"use client";

import { useState } from "react";
import Icon from "./Icon";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number[]>([]);

  const toggle = (i: number) =>
    setOpen((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]));

  return (
    <div className="divide-y divide-line rounded-[16px] border border-line bg-surface">
      {items.map((item, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={item.q} className="px-5 py-1 sm:px-6">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => toggle(i)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-semibold text-ink"
            >
              {item.q}
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <Icon name="plus" size={15} />
              </span>
            </button>
            {isOpen && (
              <p id={`faq-${i}`} className="max-w-[68ch] pb-5 text-[0.95rem] leading-relaxed text-body">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
