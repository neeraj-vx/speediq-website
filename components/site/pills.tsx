import type { ReactNode } from "react";

/* The site's buttons: a black gradient pill and a white one with a chevron, plus a quiet
   text link for the secondary action. */

const Chevron = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M9.5 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The site's buttons, after the reference: a near-black one and a white one, each
 *  flat, the white one with a hairline edge and a chevron. `primary` is the black one
 *  and `outline` is the white one, so older call sites keep working. */
export function PillButton({
  href,
  children,
  size = "md",
  variant = "primary",
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "dark" | "light" | "outline";
  /** Show the trailing chevron. Defaults to on for the white button, off for the black one. */
  icon?: boolean;
  className?: string;
}) {
  const dark = variant === "primary" || variant === "dark";
  const dims = size === "lg" ? "h-[52px] px-6 text-[17px]" : size === "sm" ? "h-9 px-4 text-[14.5px]" : "h-11 px-5 text-[15.5px]";
  const tone = dark
    ? "bg-gradient-to-b from-[#36363c] to-[#0d0d10] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.9)] hover:from-[#46464d] hover:to-[#17171b]"
    : "bg-gradient-to-b from-white to-[#edf1f7] text-ink shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(10,30,90,0.12),0_0_0_1px_rgba(10,30,90,0.1)] hover:to-[#e2e9f3]";
  const showIcon = icon ?? !dark;
  return (
    <a href={href} className={`group inline-flex items-center justify-center gap-2 rounded-[9px] font-medium transition-shadow duration-200 active:translate-y-px ${dims} ${tone} ${className}`}>
      {children}
      {showIcon ? <Chevron className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" /> : null}
    </a>
  );
}

/** A quiet text link with an arrow, for the secondary action. */
export function TextLink({
  href,
  children,
  tone = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const color = tone === "light" ? "text-white/85 hover:text-white" : "text-ink hover:text-accent";
  return (
    <a href={href} className={`group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${color} ${className}`}>
      {children}
      <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}
