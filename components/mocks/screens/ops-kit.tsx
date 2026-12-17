import type { CSSProperties, ReactNode } from "react";

import { MIcon } from "../icons";

/* Shared pieces for the calls, analytics, sequence, prospecting, billing and team mocks. They copy
   the app's own primitives (components/ui in the main app): underline tabs, grey status pills, the
   bordered section card, the spreadsheet-style table, form boxes and the extra icons those screens
   need. Sizes are px, as for a 1600px desktop; nothing here uses a viewport breakpoint. */

/* ------------------------------------------------------------------ */
/* Icons the shared set does not have (24px grid, 1.5 stroke)           */
/* ------------------------------------------------------------------ */

const PHONE =
  "M7 3.8a1.4 1.4 0 0 1 1.4.85l1.1 2.6a1.4 1.4 0 0 1-.32 1.6l-.95.9a10.5 10.5 0 0 0 4.2 4.2l.9-.95a1.4 1.4 0 0 1 1.6-.32l2.6 1.1a1.4 1.4 0 0 1 .85 1.4v2.1a1.6 1.6 0 0 1-1.75 1.6C9.8 20.3 3.7 14.2 3.4 6.15A1.6 1.6 0 0 1 5 4.4h2Z";

export const OP = {
  "phone-in": `${PHONE}M20.5 3.5l-5.5 5.5M15 5.2V9h3.8`,
  "phone-out": `${PHONE}M15 9l5.5-5.5M16.2 3.5H20.5V7.8`,
  mic: "M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3ZM6 11.5a6 6 0 0 0 12 0M12 17.5V20.5",
  refresh:
    "M19.5 11A7.5 7.5 0 0 0 6.3 6.8L4.5 8.5M4.5 4v4.5H9M4.5 13a7.5 7.5 0 0 0 13.2 4.2l1.8-1.7M19.5 20v-4.5H15",
  wallet:
    "M4 7.5A2.5 2.5 0 0 1 6.5 5H17v3M4 7.5V17a2 2 0 0 0 2 2h12a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 18 8H6.5A2.5 2.5 0 0 1 4 7.5ZM15.5 13.5h.01",
  "credit-card": "M4.5 6h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM3.5 10h17M7 14.5h3",
  "arrow-up": "M12 19V5M6 11l6-6 6 6",
  "arrow-down": "M12 5v14M6 13l6 6 6-6",
  "arrow-right": "M5 12h14M13 6l6 6-6 6",
  "arrow-ccw": "M4.5 4.5V9H9M5.4 9A8 8 0 1 1 4.2 13",
  external: "M14 4.5h5.5V10M19.5 4.5 11 13M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5H10",
  "x-circle": "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM9 9l6 6M15 9l-6 6",
  crown: "M4 8l3.5 4L12 6l4.5 6L20 8l-1.5 10h-13L4 8Z",
  pin: "M12 20.5s6-5.2 6-10.2a6 6 0 1 0-12 0c0 5 6 10.2 6 10.2ZM12 12a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z",
  funnel: "M4 5.5h16l-6 7.5v5.5l-4-2V13L4 5.5Z",
  percent: "M18 6 6 18M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM16 17.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  volume: "M4 9.5h3l4.5-4v13L7 14.5H4v-5ZM15 9a4 4 0 0 1 0 6",
  "check-circle": "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM8.5 12.2l2.5 2.5 4.5-5",
  bucket: "M5 7.5h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 7.5ZM8 7.5V6a4 4 0 0 1 8 0v1.5",
} as const;

export type OpIconName = keyof typeof OP;

export function OIcon({ name, size = 16, className, weight }: { name: OpIconName; size?: number; className?: string; weight?: number }) {
  return <MIcon d={OP[name]} size={size} className={className} weight={weight} />;
}

/* ------------------------------------------------------------------ */
/* Page chrome                                                          */
/* ------------------------------------------------------------------ */

/** The page title block. The description wraps at the app's 896px, which the shared header does not. */
export function PageTitle({
  title,
  description,
  descWidth = 896,
  actions,
  className = "",
}: {
  title: string;
  description?: string;
  descWidth?: number;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-6 ${className}`}>
      <div className="min-w-0">
        <div className="text-[26px] font-semibold leading-[1.2] text-[#111111]" style={{ letterSpacing: "-0.025em" }}>
          {title}
        </div>
        {description ? (
          <div className="mt-1.5 text-[13.5px] text-[#74746f]" style={{ maxWidth: descWidth }}>
            {description}
          </div>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/** Routed tabs: plain text, a 2px blue line under the active one, a hairline across the width. */
export function UnderlineTabs({
  items,
  active,
  className = "",
}: {
  items: { label: string; icon?: ReactNode }[];
  active: number;
  className?: string;
}) {
  return (
    <div className={`w-full shadow-[inset_0_-1px_0_#e4e4e7] ${className}`}>
      <div className="inline-flex items-stretch gap-1">
        {items.map((it, i) => (
          <span
            key={it.label}
            className={`relative flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium ${
              i === active ? "text-zinc-900" : "text-zinc-500"
            }`}
          >
            {it.icon}
            {it.label}
            {i === active ? <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0526D9]" /> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pills, badges, form boxes                                            */
/* ------------------------------------------------------------------ */

/** The app's StatusPill: a quiet grey chip; only a failure is red. */
export function Pill({ tone = "neutral", dot, children }: { tone?: "neutral" | "danger" | "good"; dot?: boolean; children: ReactNode }) {
  const look = tone === "danger" ? "bg-red-50 text-red-700" : "bg-zinc-100 text-zinc-600";
  const dotColor = tone === "danger" ? "bg-red-500" : tone === "good" ? "bg-[#0526D9]" : "bg-zinc-400";
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium ${look}`}>
      {dot ? <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} /> : null}
      {children}
    </span>
  );
}

/** Badge, in the app's three looks. */
export function Badge({ variant = "secondary", className = "", children }: { variant?: "default" | "secondary" | "outline"; className?: string; children: ReactNode }) {
  const look =
    variant === "default"
      ? "bg-[#0526D9] text-white"
      : variant === "outline"
        ? "border border-zinc-200 text-[#111111]"
        : "bg-[#f3f4f6] text-[#111827]";
  return <span className={`inline-flex items-center rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium ${look} ${className}`}>{children}</span>;
}

/** A text input as the app draws it: 32px high, hairline border, 13px text. */
export function InputBox({
  children,
  placeholder,
  className = "",
  style,
}: {
  children?: ReactNode;
  placeholder?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`flex h-8 items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] shadow-[0_1px_1px_rgba(0,0,0,0.02)] ${placeholder ? "text-zinc-400" : "text-[#18181b]"} ${className}`}
      style={style}
    >
      <span className="truncate">{children}</span>
    </span>
  );
}

export function TextBox({ children, placeholder, className = "", style }: { children: ReactNode; placeholder?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`rounded-[8px] border border-zinc-200 bg-white px-3 py-2 text-[13px] leading-[1.5] shadow-[0_1px_1px_rgba(0,0,0,0.02)] ${placeholder ? "text-zinc-400" : "text-[#18181b]"} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Check({ on = false }: { on?: boolean }) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border-[1.5px] shadow-[0_1px_1px_rgba(16,24,40,0.05)] ${
        on ? "border-[#0526D9] bg-[#0526D9] text-white" : "border-zinc-300 bg-white"
      }`}
    >
      {on ? (
        <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden>
          <path d="M2.5 6.2l2.4 2.4 4.6-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Cards and tables                                                     */
/* ------------------------------------------------------------------ */

/** The reports card: 12px radius, 20px padding, small bold title with a grey subtitle. */
export function SectionCard({
  title,
  subtitle,
  right,
  children,
  className = "",
  style,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section className={`rounded-[12px] border border-zinc-200 bg-white p-5 ${className}`} style={style}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-[#111111]">{title}</div>
          {subtitle ? <div className="mt-0.5 text-xs text-[#74746f]">{subtitle}</div> : null}
        </div>
        {right}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Class strings for the app's table: pale header, hairlines between rows and columns, 13px text. */
export const sheet = {
  surface: "overflow-hidden rounded-[12px] border border-zinc-200 bg-white",
  table: "w-full border-separate border-spacing-0 text-[13px]",
  thead: "bg-zinc-50",
  th: "h-9 whitespace-nowrap border-b border-zinc-200 px-3 text-left align-middle text-[13px] font-medium text-zinc-500 [&:not(:last-child)]:border-r",
  td: "border-b border-zinc-200 px-3 py-1.5 align-middle text-[13px] text-zinc-800 [&:not(:last-child)]:border-r",
  tbody: "[&>tr:last-child>td]:border-b-0",
  selected: "[&>td]:bg-[rgba(5,38,217,0.05)]",
} as const;

/** A small bordered button as the app draws `size="sm"`. */
export function SmallBtn({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`mock-btn-light inline-flex h-7 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-2.5 text-xs font-medium ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

/** A square ghost icon button (32px). */
export function GhostIcon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-zinc-500 ${className}`}>{children}</span>;
}

/** A small round swatch + label, for chart legends. */
export function LegendItem({ color, label, round = false }: { color: string; label: string; round?: boolean }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 ${round ? "rounded-full" : "rounded-[3px]"}`} style={{ background: color }} />
      {label}
    </span>
  );
}
