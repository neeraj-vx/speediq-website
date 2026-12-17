import type { CSSProperties, ReactNode } from "react";

import { PH, WIDGET_MARKS, type PhName, type WidgetMark } from "./engage-icons";

/* Pieces shared by the engage screens (live chat, forms, booking). The platform pages use the
   app's Phosphor glyphs, so those are drawn from the real paths (engage-icons.ts) rather than
   the shared outline set. */

/** An app icon (Phosphor, 256px grid, filled outline). */
export function PhIcon({ name, size = 16, className, style }: { name: PhName; size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden className={className} style={style}>
      {PH[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** A live chat widget brand mark (the picker grid, the launcher and the panel header). */
export function MarkIcon({ name, size = 22, color, className }: { name: WidgetMark; size?: number; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden className={className} style={{ color, flexShrink: 0 }}>
      {WIDGET_MARKS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** The app's Card: 12px radius, hairline border, no shadow. */
export function AppCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[12px] border border-zinc-200/80 bg-white ${className}`}>{children}</div>;
}

/** CardHeader + CardTitle + CardDescription: a 14px semibold title over a 12px grey line. */
export function CardHead({ title, description, right }: { title: string; description?: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-2 px-5 pb-3 pt-5">
      <div className="min-w-0">
        <div className="text-[14px] font-semibold leading-none text-[#18181b]" style={{ letterSpacing: "-0.01em" }}>
          {title}
        </div>
        {description ? <div className="mt-1.5 text-[12px] leading-4 text-[#71717a]">{description}</div> : null}
      </div>
      {right}
    </div>
  );
}

/** Field label: 14px medium. */
export function FieldLabel({ children }: { children: ReactNode }) {
  return <div className="text-[14px] font-medium leading-none text-[#18181b]">{children}</div>;
}

/** Helper line under a control. */
export function Help({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`text-[12px] leading-4 text-[#74746f] ${className}`}>{children}</div>;
}

/** The app's text input: 32px tall, 8px radius. */
export function InputBox({ children, className = "", mono = false, muted = false }: { children?: ReactNode; className?: string; mono?: boolean; muted?: boolean }) {
  return (
    <div
      className={`flex h-8 w-full items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] ${muted ? "text-zinc-400" : "text-[#18181b]"} ${mono ? "font-mono" : ""} ${className}`}
    >
      <span className="truncate">{children}</span>
    </div>
  );
}

/** Grey status chip with an optional dot, as on the forms list and the page headers. */
export function StatusPill({ children, dot }: { children: ReactNode; dot?: "blue" | "grey" | "green" }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-zinc-100 px-2 py-0.5 text-[11.5px] font-medium text-zinc-700">
      {dot ? <span className={`h-1.5 w-1.5 rounded-full ${dot === "blue" ? "bg-[#0526D9]" : dot === "green" ? "bg-emerald-500" : "bg-zinc-400"}`} /> : null}
      {children}
    </span>
  );
}

/** Tabs with Phosphor icons: grey pills, the active one a blue button. */
export function IconPillTabs({
  items,
  active,
  full = false,
  size = "md",
  className = "",
}: {
  items: { label: string; icon?: PhName }[];
  active: number;
  full?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 ${full ? "w-full" : ""} ${className}`}>
      {items.map((it, i) => {
        const on = i === active;
        return (
          <span
            key={it.label}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] font-medium ${size === "sm" ? "h-7 px-2.5 text-[12px]" : "h-8 px-3 text-[13px]"} ${full ? "flex-1" : ""} ${
              on ? "mock-btn-dark" : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {it.icon ? <PhIcon name={it.icon} size={16} /> : null}
            {it.label}
          </span>
        );
      })}
    </div>
  );
}
