"use client";

import { useState } from "react";

import { Icon } from "@/components/site/icons";

import { Reveal } from "./motion";

/* The FAQ list. One question open at a time: opening another closes the open one, and both slide.
   The answer's height animates through a grid row going from 0fr to 1fr (so it works for any length
   of text, with no measuring), while its text fades and settles. The answers stay in the page and are
   only made inert while closed, so they are still readable by search engines and skipped by Tab.
   Rows come in one after another when the list scrolls into view. Reduced motion turns all of it off. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <Reveal key={f.q} delay={i * 55}>
            <button
              type="button"
              id={`faq-q-${i}`}
              aria-expanded={on}
              aria-controls={`faq-a-${i}`}
              onClick={() => setOpen(on ? null : i)}
              className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left text-[17px] font-medium text-ink transition-colors duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {f.q}
              <span
                aria-hidden
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-[background-color,color] duration-300 ease-out motion-reduce:transition-none ${
                  on ? "bg-accent text-white" : "bg-mist text-ink"
                }`}
              >
                {/* Only the plus turns (into a cross); the tile stays square. */}
                <Icon
                  name="plus"
                  className={`h-3.5 w-3.5 transition-transform duration-300 ease-out motion-reduce:transition-none ${on ? "rotate-45" : ""}`}
                  strokeWidth={2}
                />
              </span>
            </button>
            <div
              id={`faq-a-${i}`}
              role="region"
              aria-labelledby={`faq-q-${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-6 pr-12 text-[15.5px] leading-[1.7] text-body transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    on ? "translate-y-0" : "-translate-y-2"
                  }`}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
