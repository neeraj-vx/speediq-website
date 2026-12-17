"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/* Scroll reveal. Content is visible in the server HTML, so nothing depends on
   JavaScript to be readable. After mount, anything still below the fold is hidden
   and eased in when it scrolls into view; anything already on screen is left
   alone, so there is no flash. Reduced motion skips all of it. While an element is
   hidden, looping animations inside it (class `.anim`, see globals.css) are held,
   and they start when it appears. */

type State = "ssr" | "hidden" | "shown";

export function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: ElementType;
  /** Milliseconds to wait once it is in view; use it to stagger siblings. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("shown");
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setState("shown");
      return;
    }
    setState("hidden");
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setState("shown");
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(timer);
    };
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && show(), { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    // A safety net: if the page shifted while images loaded, or the observer was
    // slow after a long jump, anything that is plainly on screen is shown anyway.
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) show();
    };
    const timer = window.setTimeout(check, 1500);
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      done = true;
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(timer);
    };
  }, []);

  const cls = state === "hidden" ? "rv rv-hidden" : state === "shown" ? "rv rv-in" : "";
  return (
    <Tag ref={ref} className={`${className} ${cls}`} style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
