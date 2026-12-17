import type { ReactNode } from "react";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { MIcon, type MIconName } from "../icons";

/* Shared pieces for the messaging screens (WhatsApp, email and SMS campaigns, WhatsApp templates).
   They copy the app's own components: the routed channel tabs, the status chip, the metric
   cards, the data table sheet and the details card. Colours: ink #111111, muted #74746f. */

/* Icons the shared set does not have (24px grid, same 1.5 stroke). */
export const ICON_RETRY = "M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5";
export const ICON_SYNC = "M20 12a8 8 0 0 1-13.7 5.6M4 12A8 8 0 0 1 17.7 6.4M17.7 3v3.4h-3.4M6.3 21v-3.4h3.4";
export const ICON_ARROW_UP_RIGHT = "M7 17 17 7M8 7h9v9";

/* ------------------------------------------------------------------ */
/* Page frame, channel tabs, header                                     */
/* ------------------------------------------------------------------ */

/** The page column: 1360px wide, 32px side padding, content simply runs off the bottom. */
export function Frame({ children }: { children: ReactNode }) {
  return <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">{children}</div>;
}

const CHANNELS: { key: Extract<ChannelKey, "whatsapp" | "email" | "sms">; label: string }[] = [
  { key: "whatsapp", label: "WhatsApp" },
  { key: "email", label: "Email" },
  { key: "sms", label: "SMS" },
];

/** The routed channel tabs above Campaigns and Templates: plain text, a blue line under the active one. */
export function ChannelTabs({ active }: { active: "whatsapp" | "email" | "sms" }) {
  return (
    <div className="w-full shrink-0 shadow-[inset_0_-1px_0_#e4e4e7]">
      <div className="inline-flex items-stretch gap-1">
        {CHANNELS.map((c) => {
          const on = c.key === active;
          return (
            <span
              key={c.key}
              className={`relative flex h-9 items-center justify-center gap-1.5 whitespace-nowrap px-3 text-[13px] font-medium ${
                on ? "text-zinc-900" : "text-zinc-500"
              }`}
            >
              <ChannelIcon channel={c.key} size={16} />
              {c.label}
              {on ? <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0526D9]" /> : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** The app's page header: 26px title, an optional chip beside it, a grey description, actions on the right. */
export function PageHead({
  title,
  description,
  chip,
  actions,
}: {
  title: string;
  description?: string;
  chip?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-6">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-[26px] font-semibold leading-[1.2] text-[#111111]" style={{ letterSpacing: "-0.025em" }}>
            {title}
          </div>
          {chip}
        </div>
        {description ? <div className="mt-1.5 text-[13.5px] text-[#74746f]">{description}</div> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/** A 32px button (28px when small), like the app's outline and primary buttons. */
export function MBtn({
  children,
  icon,
  iconPath,
  variant = "outline",
  danger = false,
  small = false,
}: {
  children?: ReactNode;
  icon?: MIconName;
  iconPath?: string;
  variant?: "outline" | "primary";
  danger?: boolean;
  small?: boolean;
}) {
  // The app's two button looks come from the mock-btn-* classes (gradient, hairline edge, shadow).
  // A red label has to be set inline: the class sets its own text colour.
  const look = variant === "primary" ? "mock-btn-dark" : "mock-btn-light";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] font-medium ${
        small ? "h-7 px-2.5 text-[12px]" : "h-8 px-3.5 text-[13px]"
      } ${look}`}
      style={danger ? { color: "#dc2626" } : undefined}
    >
      {icon || iconPath ? <MIcon name={icon} d={iconPath} size={16} /> : null}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Chips, cards                                                         */
/* ------------------------------------------------------------------ */

export type Tone = "active" | "pending" | "neutral" | "danger";

const TONES: Record<Tone, { chip: string; dot: string | null }> = {
  active: { chip: "bg-zinc-100 text-zinc-700", dot: "bg-[#0526D9]" },
  pending: { chip: "bg-zinc-100 text-zinc-700", dot: "bg-zinc-400" },
  neutral: { chip: "bg-zinc-100 text-zinc-600", dot: null },
  danger: { chip: "bg-red-50 text-red-700", dot: "bg-red-500" },
};

/** The small status chip: blue dot for live states, grey dot for waiting, none for a draft, red for failures. */
export function StatusChip({ tone = "neutral", children, className = "" }: { tone?: Tone; children: ReactNode; className?: string }) {
  const t = TONES[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] px-2 py-0.5 text-[11.5px] font-medium ${t.chip} ${className}`}
    >
      {t.dot ? <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} /> : null}
      {children}
    </span>
  );
}

const CARD = "rounded-[12px] border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

export function SectionTitle({ children }: { children: ReactNode }) {
  return <div className="mb-3 text-[14px] font-semibold leading-5 text-[#111111]">{children}</div>;
}

/** A metric tile: small grey label, a 20px figure and an optional hint under it. */
export function MetricCard({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className={`${CARD} p-4`}>
      <div className="text-[12px] leading-4 text-[#74746f]">{label}</div>
      <div className="mt-1 text-[20px] font-semibold leading-7 tabular-nums text-[#111111]">{value}</div>
      {sub ? <div className="mt-0.5 text-[12px] leading-4 text-[#74746f]">{sub}</div> : null}
    </div>
  );
}

/** The credit usage tile that sits at the end of a campaign's overview row. */
export function CreditCard({ net, charged, refunded }: { net?: number; charged?: number; refunded?: number }) {
  const label = (
    <div className="flex items-center gap-2 text-[12px] uppercase leading-4 text-[#74746f]" style={{ letterSpacing: "0.05em" }}>
      <MIcon name="bolt" size={12} />
      Credit usage
    </div>
  );
  if (net === undefined) {
    return (
      <div className="flex flex-col gap-1 rounded-[16px] border border-zinc-200 bg-white p-4">
        {label}
        <div className="text-[16px] font-semibold leading-6 text-[#111111]">— credits</div>
        <div className="text-[12px] leading-4 text-[#74746f]">No sends recorded yet for this campaign.</div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2 rounded-[16px] border border-zinc-200 bg-white p-4">
      {label}
      <div className="text-[16px] font-semibold leading-6 tabular-nums text-[#111111]">
        {net} credits
        <span className="ml-2 text-[12px] font-normal text-[#74746f]">(net)</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[12px] leading-4">
        <div>
          <div className="text-[#74746f]">Charged</div>
          <div className="font-medium tabular-nums text-[#111111]">{charged}</div>
        </div>
        <div>
          <div className="text-[#74746f]">Refunded</div>
          <div className="font-medium tabular-nums text-[#111111]">{refunded}</div>
        </div>
      </div>
    </div>
  );
}

/** "CRM results": replies attributed to the campaign and the leads they created. */
export function CrmResults({ replies, leads, won, value }: { replies: number; leads: number; won: number; value: string }) {
  const cards: [string, string][] = [
    ["Replies", String(replies)],
    ["Leads created", String(leads)],
    ["Won", String(won)],
    ["Pipeline value", value],
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-[14px] font-semibold leading-5 text-[#111111]">CRM results</div>
        {leads > 0 ? (
          <span className="inline-flex items-center gap-1 text-[12px] font-medium leading-4 text-[#6b7280]">
            View leads
            <MIcon d={ICON_ARROW_UP_RIGHT} size={14} />
          </span>
        ) : null}
      </div>
      <div className="grid grid-cols-4 gap-3">
        {cards.map(([label, v]) => (
          <div key={label} className={`${CARD} p-4`}>
            <div className="text-[12px] leading-4 text-[#6b7280]">{label}</div>
            <div className="text-[24px] font-semibold leading-8 tabular-nums text-[#111111]">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A titled card with the app's 20px padding (the campaign Details panel). */
export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={CARD}>
      <div className="px-5 pb-3 pt-5">
        <div className="text-[14px] font-semibold leading-none text-[#111111]" style={{ letterSpacing: "-0.025em" }}>
          {title}
        </div>
      </div>
      <div className="px-5 pb-5 text-[14px]">{children}</div>
    </div>
  );
}

/** The small caption above a value in the Details panel. */
export function Caption({ children }: { children: ReactNode }) {
  return <div className="text-[12px] leading-4 text-[#74746f]">{children}</div>;
}

/** The dated lines at the foot of the Details panel: a grey label, then the value. */
export function DetailLines({ lines }: { lines: [string, ReactNode][] }) {
  return (
    <div className="divide-y divide-zinc-100 border-t border-zinc-100 pt-4">
      {lines.map(([k, v]) => (
        <div key={k} className="py-2 leading-5 first:pt-0 last:pb-0">
          <span className="text-[#74746f]">{k}</span> {v}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data table                                                           */
/* ------------------------------------------------------------------ */

export function Check({ on = false }: { on?: boolean }) {
  return (
    <span
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[4px] border align-middle ${
        on ? "border-[#0526D9] bg-[#0526D9] text-white" : "border-zinc-300 bg-white"
      }`}
    >
      {on ? <MIcon name="check" size={12} weight={2.5} /> : null}
    </span>
  );
}

export type Col<T> = {
  id: string;
  header?: ReactNode;
  align?: "right";
  /** Shows the grey up/down arrows next to the header, like a sortable column. */
  sortable?: boolean;
  /** Pixel width, for the columns the app gives a fixed width. */
  width?: number;
  /** Grey text (the app's text-zinc-500 columns) instead of the default near-black. */
  muted?: boolean;
  /** Extra classes for the cell. */
  className?: string;
  /** The header cell holds a checkbox: narrow and centred. */
  box?: boolean;
  cell: (row: T, index: number) => ReactNode;
};

/** The app's data table: a rounded hairline sheet, a pale header row, 13px cells with hairlines between them. */
export function DataSheet<T>({ columns, rows }: { columns: Col<T>[]; rows: T[] }) {
  const last = columns.length - 1;
  return (
    <div className="overflow-hidden rounded-[16px] border border-zinc-200 bg-white">
      <table className="w-full border-separate border-spacing-0 text-[13px]">
        <colgroup>
          {columns.map((c) => (
            <col key={c.id} style={c.box ? { width: 44 } : c.width ? { width: c.width } : undefined} />
          ))}
        </colgroup>
        <thead className="bg-zinc-50">
          <tr>
            {columns.map((c, i) => (
              <th
                key={c.id}
                className={`h-9 whitespace-nowrap border-b border-zinc-200 align-middle text-[13px] font-medium text-zinc-500 ${
                  c.box ? "px-0 text-center" : `px-3 ${c.align === "right" ? "text-right" : "text-left"}`
                } ${i < last ? "border-r" : ""}`}
                style={c.box ? { width: 44, minWidth: 44 } : c.width ? { minWidth: c.width } : undefined}
              >
                {c.sortable ? (
                  <span className={`-mx-1 flex items-center gap-1 px-1 py-0.5 ${c.align === "right" ? "justify-end" : ""}`}>
                    {c.header}
                    <MIcon name="chevrons-updown" size={14} className="opacity-40" />
                  </span>
                ) : (
                  c.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {columns.map((c, i) => (
                <td
                  key={c.id}
                  className={`border-zinc-200 align-middle text-[13px] ${c.muted ? "text-zinc-500" : "text-zinc-800"} ${
                    c.box ? "px-0 text-center" : `px-3 py-1.5 ${c.align === "right" ? "text-right" : "text-left"}`
                  } ${ri < rows.length - 1 ? "border-b" : ""} ${i < last ? "border-r" : ""} ${c.className ?? ""}`}
                >
                  {c.cell(r, ri)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The "···" icon button at the end of a list row (vertical dots on a card). */
export function RowMenu({ vertical = false }: { vertical?: boolean }) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-zinc-500">
      <MIcon name="dots" size={vertical ? 16 : 20} className={vertical ? "" : "rotate-90"} />
    </span>
  );
}
