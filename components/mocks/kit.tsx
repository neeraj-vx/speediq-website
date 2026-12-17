import type { CSSProperties, ReactNode } from "react";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { LogoMark } from "@/components/site/icons";

import { MIcon, type MIconName } from "./icons";
import { personPhoto } from "./people";

/* The pieces every product mockup is built from: the app shell (sidebar and top bar), page
   headers, buttons, tabs, chips, avatars and channel marks. Sizes and colours were measured on
   the live dashboard, so a mock laid out with these looks like the real page.

   Channel marks (WhatsApp, Email, SMS…) are the site-wide set in components/channels/channel-icon;
   import ChannelIcon, ChannelKey and CHANNEL_LABEL from there.

   App tokens: ink #18181b, body #52525b, muted #71717a, faint #a1a1aa, hairline #ececee,
   border #e4e4e7, sidebar #fafafa, accent #0526d9, accent tint #edf0ff. */

/* ------------------------------------------------------------------ */
/* Avatars                                                              */
/* ------------------------------------------------------------------ */

const AVATAR_COLORS = ["#6366f1", "#f43f5e", "#14b8a6", "#10b981", "#f59e0b", "#8b5cf6", "#f97316", "#06b6d4", "#ec4899"];

export function Avatar({
  name,
  size = 36,
  color,
  badge,
  className = "",
}: {
  name: string;
  size?: number;
  /** Index into the palette, or a CSS colour. Defaults to one picked from the name. */
  color?: number | string;
  badge?: ChannelKey;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = typeof color === "string" ? color : AVATAR_COLORS[(color ?? hash) % AVATAR_COLORS.length];
  // A person with a profile photo shows it; anyone else falls back to their initials on a colour.
  const photo = personPhoto(name);
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" width={size} height={size} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" style={{ background: bg }} />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center rounded-full font-medium text-white"
          style={{ background: bg, fontSize: Math.round(size * 0.38) }}
        >
          {initials}
        </span>
      )}
      {badge ? (
        <span
          className="absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full bg-white ring-2 ring-white"
          style={{ width: Math.round(size * 0.42), height: Math.round(size * 0.42) }}
        >
          <ChannelIcon channel={badge} size={Math.round(size * 0.3)} />
        </span>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                             */
/* ------------------------------------------------------------------ */

export function Btn({
  children,
  icon,
  variant = "outline",
  className = "",
  style,
}: {
  children?: ReactNode;
  icon?: MIconName;
  /** primary and dark are the same blue button (the app has one); outline is the white one. */
  variant?: "outline" | "primary" | "ghost" | "dark";
  className?: string;
  style?: CSSProperties;
}) {
  const look =
    variant === "primary" || variant === "dark"
      ? "mock-btn-dark"
      : variant === "ghost"
        ? "text-[#52525b]"
        : "mock-btn-light";
  return (
    <span
      className={`inline-flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] px-3.5 text-[13px] font-medium ${look} ${className}`}
      style={style}
    >
      {icon ? <MIcon name={icon} size={16} /> : null}
      {children}
    </span>
  );
}

export function IconBtn({ name, dot, className = "" }: { name: MIconName; dot?: boolean; className?: string }) {
  return (
    <span className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-[#71717a] ${className}`}>
      <MIcon name={name} size={16} />
      {dot ? <span className="absolute right-[7px] top-[6px] h-[6px] w-[6px] rounded-full bg-[#ef4444] ring-2 ring-white" /> : null}
    </span>
  );
}

/** The app's Tabs: grey pills, with the active one the same blue as a primary button. */
export function PillTabs({
  items,
  active,
  full = false,
  className = "",
}: {
  items: { label: string; icon?: MIconName; channel?: ChannelKey; count?: number }[];
  active: number;
  full?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 ${full ? "w-full" : ""} ${className}`}>
      {items.map((it, i) => {
        const on = i === active;
        return (
          <span
            key={it.label}
            className={`flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium ${full ? "flex-1" : ""} ${
              on ? "mock-btn-dark" : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {it.channel ? <ChannelIcon channel={it.channel} size={16} white={on} /> : it.icon ? <MIcon name={it.icon} size={16} /> : null}
            {it.label}
            {typeof it.count === "number" ? <span className={`ml-0.5 text-[12px] ${on ? "text-white/65" : "text-zinc-400"}`}>{it.count}</span> : null}
          </span>
        );
      })}
    </div>
  );
}

export function Chip({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`inline-flex items-center rounded-[6px] bg-zinc-100 px-2 py-0.5 text-[11.5px] font-medium text-zinc-600 ${className}`} style={style}>
      {children}
    </span>
  );
}

export function SearchField({ placeholder, className = "", kbd }: { placeholder: string; className?: string; kbd?: string }) {
  return (
    <span className={`flex h-8 items-center gap-2 rounded-[8px] border border-zinc-200 bg-white px-2.5 text-[13px] text-[#71717a] shadow-[0_1px_1px_rgba(0,0,0,0.02)] ${className}`}>
      <MIcon name="search" size={15} />
      <span className="flex-1 truncate">{placeholder}</span>
      {kbd ? <span className="rounded-[5px] bg-zinc-100 px-1.5 py-px text-[11px] text-zinc-500">{kbd}</span> : null}
    </span>
  );
}

export function SelectField({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flex h-8 items-center gap-2 rounded-[8px] border border-zinc-200 bg-white pl-3 pr-2.5 text-[13px] text-[#18181b] shadow-[0_1px_1px_rgba(0,0,0,0.02)] ${className}`}>
      {children}
      <MIcon name="caret-down" size={14} className="text-zinc-500" />
    </span>
  );
}

export function Toggle({ on, size = "md" }: { on: boolean; size?: "sm" | "md" }) {
  const w = size === "sm" ? 28 : 34;
  const h = size === "sm" ? 16 : 20;
  return (
    <span
      className={`relative inline-block shrink-0 rounded-full ${on ? "bg-[#0526d9]" : "bg-zinc-200"}`}
      style={{ width: w, height: h }}
    >
      <span
        className="absolute top-[2px] rounded-full bg-white shadow-sm"
        style={{ width: h - 4, height: h - 4, left: on ? w - h + 2 : 2 }}
      />
    </span>
  );
}

/** The page title block: 26px title, grey description, actions on the right. */
export function PageHeader({
  title,
  description,
  actions,
  help,
  className = "",
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  help?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-6 ${className}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-[26px] font-semibold leading-[1.2] text-[#111111]" style={{ letterSpacing: "-0.025em" }}>
            {title}
          </div>
          {help ? <MIcon name="info" size={16} className="mt-1 text-zinc-400" /> : null}
        </div>
        {description ? <div className="mt-1.5 text-[13.5px] text-[#74746f]">{description}</div> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App shell                                                            */
/* ------------------------------------------------------------------ */

type NavItem = { label: string; icon: MIconName };
type NavGroup = { label?: string; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    items: [
      { label: "Dashboard", icon: "grid" },
      { label: "Assistant", icon: "assistant" },
      { label: "Inbox", icon: "chats" },
      { label: "Calls", icon: "phone-call" },
      { label: "Analytics", icon: "chart-bar" },
    ],
  },
  {
    label: "CRM",
    items: [
      { label: "Leads", icon: "target" },
      { label: "Contacts", icon: "users" },
      { label: "Tasks", icon: "list-checks" },
      { label: "Operations", icon: "layers" },
    ],
  },
  {
    label: "Engage",
    items: [
      { label: "Live Chat", icon: "chat" },
      { label: "Bookings", icon: "calendar" },
      { label: "Forms", icon: "file-text" },
      { label: "Lead Capture", icon: "share" },
    ],
  },
  {
    label: "Marketing",
    items: [
      { label: "Campaigns", icon: "megaphone" },
      { label: "AI Outreach", icon: "send" },
      { label: "Templates", icon: "layout" },
      { label: "Audiences", icon: "contact-book" },
      { label: "Prospecting", icon: "binoculars" },
    ],
  },
  {
    label: "Automation",
    items: [
      { label: "Workflows", icon: "bolt" },
      { label: "AI Conversations", icon: "robot" },
    ],
  },
];

export const NAV_LABELS = NAV.flatMap((g) => g.items.map((i) => i.label));

function Sidebar({ active }: { active: string }) {
  return (
    <div className="relative flex h-full w-[224px] shrink-0 flex-col overflow-hidden border-r border-[#ececee] bg-[#fafafa]">
      {/* Brand block: the plain blue SpeedIQ mark and the product name (no tile behind the mark). */}
      <div className="flex h-14 shrink-0 items-center gap-2.5 px-4">
        <LogoMark className="h-[17px] w-auto text-[#0526d9]" />
        <span className="flex-1 truncate text-[15px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.02em" }}>
          SpeedIQ
        </span>
      </div>

      <div className="mx-3 mb-2.5 flex h-8 shrink-0 items-center gap-2 rounded-[8px] border border-zinc-200 bg-white px-2.5 text-[13px] text-[#71717a] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
        <MIcon name="search" size={15} />
        <span className="flex-1">Search</span>
        <span className="rounded-[5px] bg-zinc-100 px-1.5 py-px text-[10.5px] text-zinc-500">⌘ J</span>
      </div>

      <div className="flex-1 overflow-hidden px-3">
        {NAV.map((g, gi) => (
          <div key={g.label ?? "top"} className={gi > 0 ? "mt-[7px] border-t border-[#ececee] pt-[7px]" : ""}>
            {g.label ? (
              <div className="flex h-7 items-center justify-between px-2 text-[11px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.06em" }}>
                {g.label}
                <MIcon name="caret-down" size={14} className="text-zinc-400" />
              </div>
            ) : null}
            <div className="flex flex-col gap-0.5">
              {g.items.map((it) => {
                const on = it.label === active;
                return (
                  <div
                    key={it.label}
                    className={`flex h-[30px] items-center gap-2.5 rounded-[8px] px-2 text-[13px] ${
                      on ? "mock-btn-dark font-medium" : "text-[#52525b]"
                    }`}
                  >
                    <MIcon name={it.icon} size={16} className={on ? "text-white" : "text-[#71717a]"} />
                    <span>{it.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer: the launch checklist and the signed-in user sit over the end of the list. */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mock-scroll-fade h-8" />
        <div className="bg-[#fafafa] px-3 pb-1">
          <div className="flex h-9 items-center gap-2.5 px-2 text-[13px] font-medium text-[#111111]">
            <MIcon name="list-checks" size={16} className="text-[#52525b]" />
            Launch checklist
          </div>
        </div>
        <div className="flex h-14 items-center gap-2.5 bg-[#fafafa] px-4">
          <Avatar name="Alex Morgan" size={28} />
          <span className="flex-1 truncate text-[13px] font-medium text-[#52525b]">Alex Morgan</span>
          <MIcon name="chevrons-updown" size={14} className="text-zinc-400" />
        </div>
      </div>
    </div>
  );
}

function TopBar({ title, crumbs }: { title?: string; crumbs?: string[] }) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-3 border-b border-[#ececee] bg-white px-6">
      <MIcon name="panel" size={16} className="-ml-1 text-[#71717a]" />
      <span className="h-4 w-px bg-[#e4e4e7]" />
      <div className="flex min-w-0 flex-1 items-center gap-2 text-[14px]">
        {crumbs && crumbs.length > 1 ? (
          crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              <span className={i === crumbs.length - 1 ? "font-medium text-[#18181b]" : "text-[#71717a]"}>{c}</span>
              {i < crumbs.length - 1 ? <MIcon name="caret-right" size={12} className="text-zinc-400" /> : null}
            </span>
          ))
        ) : (
          <span className="font-medium text-[#18181b]">{title}</span>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Btn icon="plus">Add credits</Btn>
        <IconBtn name="speaker" />
        <IconBtn name="bell" dot />
        <IconBtn name="question" />
        <IconBtn name="gear" />
      </div>
    </div>
  );
}

/** The whole app window at 1600 x 1000: sidebar, top bar and a body that fills the rest. */
export function AppShell({
  active,
  title,
  crumbs,
  children,
  bodyClassName = "",
}: {
  /** The sidebar row to highlight. */
  active: string;
  title?: string;
  crumbs?: string[];
  children: ReactNode;
  bodyClassName?: string;
}) {
  return (
    <div className="flex h-full w-full bg-white">
      <Sidebar active={active} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={title ?? active} crumbs={crumbs} />
        <div className={`min-h-0 flex-1 overflow-hidden ${bodyClassName}`}>{children}</div>
      </div>
    </div>
  );
}
