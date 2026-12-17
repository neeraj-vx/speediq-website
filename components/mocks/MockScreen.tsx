"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { MOCK_H, MOCK_W } from "./sizes";

/* Draws a mockup at its design size and scales it to whatever width the box it sits in has,
   so the mock is laid out exactly like the real app at that size and just shrinks. The box
   keeps the design's aspect ratio, so nothing shifts while the scale is being measured; the
   content stays hidden for that first moment instead of flashing at the wrong size.

   The design size is 1600 x 1000. It is the same 16:10 shape the old screenshots had, so the
   cropping the hero and the split sections do (a max height, a zoom and a start point) works
   the same way on a mock as it did on an image. */


export function MockScreen({
  children,
  label,
  className = "",
  style,
}: {
  children: ReactNode;
  /** What the mock shows, for screen readers. The mock itself is decorative markup. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setScale(el.getBoundingClientRect().width / MOCK_W);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      // The mock is made-up UI (names, messages, numbers). Keep it out of search snippets.
      data-nosnippet
      className={`overflow-hidden ${className}`}
      style={{ position: "relative", aspectRatio: `${MOCK_W} / ${MOCK_H}`, ...style }}
    >
      <div
        className="mock-root absolute left-0 top-0 origin-top-left bg-white transition-opacity duration-300"
        style={{
          width: MOCK_W,
          height: MOCK_H,
          transform: `scale(${scale ?? 1})`,
          opacity: scale === null ? 0 : 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}
