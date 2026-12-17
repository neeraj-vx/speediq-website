import type { CSSProperties, ReactNode } from "react";

import { ChannelIcon, GoogleIcon, toChannelKey, type ChannelKey } from "@/components/channels/channel-icon";

import { MIcon } from "../icons";
import { personPhoto } from "../people";
import { PHI, type PhiName } from "./crm-icons";

/* Pieces the CRM screens share (lead record, leads list, reports, routing, operations, lead
   capture): the app's Card, small buttons, tabs, switch, checkbox, badge, the bordered table
   sheet and its pagination bar. Sizes and colours come from the app's own components (card.tsx,
   table.tsx, data-table.tsx, tabs.tsx, badge.tsx, switch.tsx), so these look like the real page.
   Buttons use the mock-btn-dark / mock-btn-light classes, never a flat fill. */

/** An app icon: Phosphor regular, drawn from the real paths (crm-icons.ts). */
export function Ph({ name, size = 16, className, style }: { name: PhiName; size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden className={className} style={style}>
      {PHI[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** The app's Card: 12px radius, hairline border, a whisper of shadow. */
export function AppCard({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-[12px] border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${className}`} style={style}>
      {children}
    </div>
  );
}

/** A `size="sm"` button (28px, 12px text). Pass an icon name for the leading glyph. */
export function SmBtn({
  children,
  icon,
  variant = "outline",
  className = "",
}: {
  children?: ReactNode;
  icon?: PhiName;
  variant?: "outline" | "primary" | "ghost";
  className?: string;
}) {
  const look = variant === "primary" ? "mock-btn-dark" : variant === "ghost" ? "text-[#3f3f46]" : "mock-btn-light";
  return (
    <span className={`inline-flex h-7 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] px-2.5 text-[12px] font-medium ${look} ${className}`}>
      {icon ? <Ph name={icon} size={16} /> : null}
      {children}
    </span>
  );
}

/** A 32px square icon-only button (ghost). */
export function GhostIconBtn({ name, size = 16, className = "" }: { name: PhiName; size?: number; className?: string }) {
  return (
    <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-zinc-500 ${className}`}>
      <Ph name={name} size={size} />
    </span>
  );
}

/** The app's Switch: 36 x 20, blue when on. */
export function Switch({ on }: { on: boolean }) {
  return (
    <span className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border-2 border-transparent ${on ? "bg-[#0526d9]" : "bg-zinc-200"}`}>
      <span className="block h-4 w-4 rounded-full bg-white shadow-sm" style={{ transform: `translateX(${on ? 16 : 0}px)` }} />
    </span>
  );
}

/** The app's Checkbox: 16px, rounded, blue with a white tick when on. */
export function Check({ on = false }: { on?: boolean }) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border-[1.5px] align-middle ${
        on ? "border-[#0526d9] bg-[#0526d9] text-white" : "border-zinc-300 bg-white shadow-[0_1px_1px_rgba(16,24,40,0.05)]"
      }`}
    >
      {on ? <MIcon name="check" size={11} weight={2.6} /> : null}
    </span>
  );
}

/** The app's Badge (rounded 8px, 11.5px medium). */
export function AppBadge({
  variant = "outline",
  children,
  className = "",
}: {
  variant?: "outline" | "secondary" | "destructive";
  children: ReactNode;
  className?: string;
}) {
  const look =
    variant === "destructive"
      ? "bg-[#dc2626] text-white"
      : variant === "secondary"
        ? "bg-[#f3f4f6] text-[#111827]"
        : "border border-zinc-200 text-[#393d46]";
  return <span className={`inline-flex items-center rounded-[8px] px-2 py-0.5 text-[11.5px] font-medium ${look} ${className}`}>{children}</span>;
}

/** The mark for a lead source: the channel's own icon when the source is a channel, Google's for Google Ads. */
export function SourceMark({ source, size = 12 }: { source: string; size?: number }) {
  if (source === "Google Ads") return <GoogleIcon size={size} className="shrink-0" />;
  const channel = source === "Meta Ads" ? "facebook" : toChannelKey(source);
  return channel ? <ChannelIcon channel={channel} size={size} className="shrink-0" /> : null;
}

/** A quiet source / tag chip: grey, 6px radius. A source that is a channel carries that channel's icon. */
export function SourceChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded-[8px] bg-zinc-100 px-1.5 py-0.5 align-middle text-[11px] font-medium leading-4 text-zinc-600">
      {typeof children === "string" ? <SourceMark source={children} /> : null}
      <span className="truncate">{children}</span>
    </span>
  );
}

/** A person's initials in a grey circle (the list's contact cell, member rows). */
export function InitialDot({ name, size = 24, textSize = 10, className = "" }: { name: string; size?: number; textSize?: number; className?: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const photo = personPhoto(name);
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt="" width={size} height={size} loading="lazy" decoding="async" className={`shrink-0 rounded-full bg-zinc-100 object-cover ${className}`} style={{ width: size, height: size }} />;
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-zinc-100 font-semibold text-zinc-600 ${className}`}
      style={{ width: size, height: size, fontSize: textSize }}
    >
      {initials}
    </span>
  );
}

/** The Leads KPI strip: four figures in one bordered, divided box. */
export function KpiStrip({ items }: { items: { label: string; value: string; hint: string }[] }) {
  return (
    <div className="grid grid-cols-4 divide-x divide-zinc-100 overflow-hidden rounded-[12px] border border-zinc-200 bg-white">
      {items.map((it) => (
        <div key={it.label} className="px-4 py-3">
          <div className="text-[12px] leading-4 text-zinc-500">{it.label}</div>
          <div className="mt-0.5 flex items-baseline gap-1.5">
            <span className="text-[18px] font-semibold leading-7 tabular-nums text-[#111827]">{it.value}</span>
            <span className="truncate text-[12px] leading-4 text-[#6b7280]">{it.hint}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The routed Tabs (section navigation): plain text, a 2px blue line under the active one. */
export function UnderlineTabs({ items, active, className = "" }: { items: { label: string; icon?: PhiName; channel?: ChannelKey }[]; active: number; className?: string }) {
  return (
    <div className={`w-full shadow-[inset_0_-1px_0_#e4e4e7] ${className}`}>
      <div className="inline-flex items-stretch gap-1">
        {items.map((it, i) => (
          <span
            key={it.label}
            className={`relative flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium ${i === active ? "text-zinc-900" : "text-zinc-500"}`}
          >
            {it.channel ? <ChannelIcon channel={it.channel} size={16} /> : it.icon ? <Ph name={it.icon} size={16} /> : null}
            {it.label}
            {i === active ? <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0526d9]" /> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The bordered table sheet                                             */
/* ------------------------------------------------------------------ */

/** Header cell: 36px tall, pale, a hairline under it and between columns. */
export const TH = "h-9 whitespace-nowrap border-b border-zinc-200 px-3 text-left align-middle text-[13px] font-medium text-zinc-500 [&:not(:last-child)]:border-r";
/** Body cell: a hairline under it and between columns. */
export const TD = "border-b border-zinc-200 px-3 py-1.5 align-middle text-[13px] leading-[19.5px] text-zinc-800 [&:not(:last-child)]:border-r";

/** The rounded, bordered sheet that holds a table. `fill` lets it take the height it is given and clip its rows. */
export function Sheet({ children, fill = false, className = "" }: { children: ReactNode; fill?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[16px] border border-zinc-200 bg-white ${fill ? "min-h-0 flex-1" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** The pagination bar under a table: rows per page, the range, and numbered pages. */
export function PaginationBar({ size, range, pages = 1 }: { size: number; range: string; pages?: number }) {
  const btn = "inline-flex h-8 min-w-8 items-center justify-center rounded-[12px] border border-zinc-200 bg-white px-2 text-[13px] tabular-nums text-zinc-600";
  return (
    <div className="flex items-center justify-between gap-3 text-[13px] text-zinc-500">
      <div className="flex items-center gap-3">
        <div className="flex h-8 items-stretch overflow-hidden rounded-[12px] border border-zinc-200 bg-white">
          <span className="flex items-center border-r border-zinc-200 bg-zinc-50 px-3">Rows per page</span>
          <span className="flex items-center gap-2 px-3 text-zinc-900">
            {size}
            <Ph name="caret-down" size={16} className="text-zinc-500" />
          </span>
        </div>
        <span className="tabular-nums">{range}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`${btn} opacity-40`}>
          <Ph name="caret-left" size={16} />
        </span>
        {Array.from({ length: pages }).map((_, i) => (
          <span key={i} className={`${btn} ${i === 0 ? "bg-zinc-100 font-medium text-zinc-900" : ""}`}>
            {i + 1}
          </span>
        ))}
        <span className={`${btn} ${pages <= 1 ? "opacity-40" : ""}`}>
          <Ph name="caret-right" size={16} />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form controls                                                        */
/* ------------------------------------------------------------------ */

/** A text input: 32px, 8px radius, hairline border. */
export function TextBox({ children, placeholder, className = "" }: { children?: ReactNode; placeholder?: string; className?: string }) {
  return (
    <span className={`flex h-8 w-full items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] ${className}`}>
      {children ?? <span className="text-zinc-400">{placeholder}</span>}
    </span>
  );
}

/** A select: the same box with a caret on the right. */
export function SelectBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flex h-8 w-full items-center justify-between gap-2 rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] text-[#18181b] ${className}`}>
      <span className="truncate">{children}</span>
      <Ph name="caret-down" size={16} className="text-zinc-500" />
    </span>
  );
}

/** A field: a 12px grey label over a control (`strong` gives the 14px medium form label). */
export function Field({ label, children, className = "", strong = false }: { label: string; children: ReactNode; className?: string; strong?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <span className={strong ? "text-[14px] font-medium leading-[14px] text-[#111827]" : "text-[12px] leading-3 text-[#6b7280]"}>{label}</span>
      {children}
    </div>
  );
}
