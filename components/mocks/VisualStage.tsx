"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { defaultPattern, StagePattern, type PatternKind, type PatternTone } from "@/components/home/StagePattern";

import { VIS_H, VIS_W } from "./sizes";

/* The stage for a visual: the same flat blue, grey or slate panel (with its line pattern) that a screen
   sits on, but the illustration is drawn straight on it, centred, with no browser window. It is laid out
   at VIS_W x VIS_H and scaled to fit the stage with a margin, never above 1.25x. */

export function VisualStage({
  w = VIS_W,
  h = VIS_H,
  toneClass,
  patternTone,
  bare = false,
  pattern,
  label,
  className = "",
  style,
  children,
}: {
  /** The stage colour class and pattern tone for the chosen tone; ShotPanel owns that mapping. */
  toneClass?: string;
  patternTone?: PatternTone;
  /** The canvas size the illustration was drawn on (default 640 x 560). */
  w?: number;
  h?: number;
  /** Draw only the illustration, with no coloured panel behind it (for a band that is already the stage). */
  bare?: boolean;
  pattern?: PatternKind;
  label: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const pad = Math.min(r.width, r.height) * 0.04;
      setScale(Math.min((r.width - pad * 2) / w, (r.height - pad * 2) / h, 1.4));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);

  return (
    <div ref={box} style={style} className={bare ? `relative ${className}` : `g-panel ${toneClass ?? ""} relative isolate overflow-hidden ${className}`}>
      {!bare && patternTone ? <StagePattern kind={pattern ?? defaultPattern[patternTone]} tone={patternTone} /> : null}
      <div
        role="img"
        aria-label={label}
        // Illustration text is made up; keep it out of search snippets.
        data-nosnippet
        className="mock-root absolute left-1/2 top-1/2 transition-opacity duration-300"
        style={{
          width: w,
          height: h,
          transform: `translate(-50%, -50%) scale(${scale ?? 1})`,
          opacity: scale === null ? 0 : 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}
