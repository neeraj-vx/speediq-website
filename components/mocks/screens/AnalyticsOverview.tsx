import type { ReactNode } from "react";

import { ChannelIcon, GoogleIcon, toChannelKey } from "@/components/channels/channel-icon";

import { AppShell } from "../kit";
import { MIcon } from "../icons";
import { LegendItem, OIcon, PageTitle, SectionCard, UnderlineTabs } from "./ops-kit";

/* Analytics: the app's tab strip over charts. The real app spreads these over its channel tabs and
   the Pipeline reports; this one screen draws a channel chart, delivery per channel, revenue by
   month and revenue by source together, from one set of consistent numbers:

     last 30 days   sent 12,430 = WhatsApp 6,420 + Email 4,880 + SMS 1,130
                    delivered 12,079 (97%), replies 2,105
     all time       won revenue $164,340 from 40 deals, Jul to Dec 2026 (Dec to date)

   Charts are plain SVG / HTML with no chart library. Blue is the main series, greys the rest. */

const BLUE = "#0526D9";
const WA = BLUE;
const EMAIL = "#a1a1aa";
const SMS = "#d4d4d8";

/* ------------------------------------------------------------------ */
/* Demo data                                                            */
/* ------------------------------------------------------------------ */

/** Split a total across weights so the parts add up to the total exactly. */
function distribute(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => (total * w) / sum);
  const out = raw.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => ({ i, f: r - Math.floor(r) })).sort((a, b) => b.f - a.f);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left--) out[order[k].i] += 1;
  return out;
}

const DAYS = 30; // Nov 16 (a Monday) to Dec 15, 2026
const START_WEEKDAY = 0; // Monday
const WEEKDAY = [1.12, 1.2, 1.1, 1.04, 0.94, 0.58, 0.46];
const wobble = (i: number, k: number) => 1 + 0.12 * Math.sin(i * 1.7 + k) + 0.07 * Math.sin(i * 0.63 + k * 2);

const dayWeekday = (i: number) => (START_WEEKDAY + i) % 7;
const EMAIL_SPIKES = new Set([3, 15, 23]); // Nov 19, Dec 1, Dec 9: campaign sends

const WHATSAPP_DAILY = distribute(6420, Array.from({ length: DAYS }, (_, i) => WEEKDAY[dayWeekday(i)] * wobble(i, 1)));
const EMAIL_DAILY = distribute(4880, Array.from({ length: DAYS }, (_, i) => (EMAIL_SPIKES.has(i) ? 6 : 1) * (0.9 + 0.2 * Math.abs(Math.sin(i * 2.1)))));
const SMS_DAILY = distribute(1130, Array.from({ length: DAYS }, (_, i) => WEEKDAY[dayWeekday(i)] * wobble(i, 4)));

const MONTHS = [
  { m: "Jul", value: 31420, won: 8 },
  { m: "Aug", value: 28960, won: 7 },
  { m: "Sep", value: 36780, won: 9 },
  { m: "Oct", value: 33150, won: 8 },
  { m: "Nov", value: 24310, won: 6 },
  { m: "Dec", value: 9720, won: 2, partial: true },
];

const SOURCES = [
  { label: "WhatsApp", value: 52880, won: 14 },
  { label: "Google Ads", value: 31260, won: 6 },
  { label: "Referral", value: 27540, won: 5 },
  { label: "Website form", value: 19870, won: 5 },
  { label: "Email", value: 14210, won: 4 },
  { label: "Instagram DM", value: 11430, won: 4 },
  { label: "Live chat", value: 7150, won: 2 },
];

const CHANNELS = [
  {
    name: "WhatsApp",
    sent: 6420,
    delivered: 6291,
    stats: [
      ["Delivery rate", "98%"],
      ["Read", "80%"],
      ["Replied", "27%"],
    ],
  },
  {
    name: "Email",
    sent: 4880,
    delivered: 4692,
    stats: [
      ["Delivery rate", "96%"],
      ["Opened", "50%"],
      ["Clicked", "11%"],
    ],
  },
  {
    name: "SMS",
    sent: 1130,
    delivered: 1096,
    stats: [
      ["Delivery rate", "97%"],
      ["Replied", "20%"],
      ["Opted out", "0.8%"],
    ],
  },
];

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const usdK = (n: number) => `$${(n / 1000).toFixed(1)}k`;

/* ------------------------------------------------------------------ */
/* Charts                                                               */
/* ------------------------------------------------------------------ */

const AXIS = "#71717a";
const GRID = "#ececee";

/** Won revenue by month: one blue column per month with its value on top. */
function RevenueColumns({ width }: { width: number }) {
  const padL = 40;
  const padT = 22;
  const padB = 26;
  const plotH = 156;
  const plotW = width - padL;
  const max = 40000;
  const slot = plotW / MONTHS.length;
  const bar = 56;
  const y = (v: number) => padT + plotH - (v / max) * plotH;
  return (
    <svg width={width} height={padT + plotH + padB} aria-hidden>
      {[0, 10000, 20000, 30000, 40000].map((t) => (
        <g key={t}>
          <line x1={padL} x2={width} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#d4d4d8" : GRID} strokeWidth="1" />
          <text x={padL - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={AXIS}>
            {t === 0 ? "$0" : `$${t / 1000}k`}
          </text>
        </g>
      ))}
      {MONTHS.map((d, i) => {
        const cx = padL + slot * i + slot / 2;
        const top = y(d.value);
        return (
          <g key={d.m}>
            <path
              d={`M${cx - bar / 2} ${padT + plotH}V${top + 4}a4 4 0 0 1 4-4h${bar - 8}a4 4 0 0 1 4 4V${padT + plotH}Z`}
              fill={BLUE}
              fillOpacity={d.partial ? 0.38 : 1}
            />
            <text x={cx} y={top - 7} textAnchor="middle" fontSize="12" fontWeight="500" fill="#18181b">
              {usdK(d.value)}
            </text>
            <text x={cx} y={padT + plotH + 18} textAnchor="middle" fontSize="11" fill={AXIS}>
              {d.partial ? "Dec (to date)" : d.m}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Messages sent per day, stacked by channel. */
function VolumeColumns({ width }: { width: number }) {
  const padL = 38;
  const padT = 8;
  const padB = 24;
  const plotH = 176;
  const plotW = width - padL;
  const max = 1000;
  const slot = plotW / DAYS;
  const bar = 15;
  const y = (v: number) => padT + plotH - (v / max) * plotH;
  const label = (i: number) => {
    const d = new Date(Date.UTC(2026, 10, 16 + i));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  };
  return (
    <svg width={width} height={padT + plotH + padB} aria-hidden>
      {[0, 250, 500, 750, 1000].map((t) => (
        <g key={t}>
          <line x1={padL} x2={width} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#d4d4d8" : GRID} strokeWidth="1" />
          <text x={padL - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={AXIS}>
            {t.toLocaleString("en-US")}
          </text>
        </g>
      ))}
      {Array.from({ length: DAYS }, (_, i) => {
        const x = padL + slot * i + (slot - bar) / 2;
        const w = WHATSAPP_DAILY[i];
        const e = EMAIL_DAILY[i];
        const s = SMS_DAILY[i];
        const base = padT + plotH;
        const hW = (w / max) * plotH;
        const hE = (e / max) * plotH;
        const hS = (s / max) * plotH;
        return (
          <g key={i}>
            <rect x={x} y={base - hW} width={bar} height={hW} fill={WA} />
            <rect x={x} y={base - hW - hE} width={bar} height={hE} fill={EMAIL} />
            <rect x={x} y={base - hW - hE - hS} width={bar} height={hS} fill={SMS} rx="2" />
          </g>
        );
      })}
      {[0, 7, 14, 21, 29].map((i) => (
        <text key={i} x={padL + slot * i + slot / 2} y={padT + plotH + 17} textAnchor={i === 29 ? "end" : i === 0 ? "start" : "middle"} fontSize="11" fill={AXIS}>
          {label(i)}
        </text>
      ))}
    </svg>
  );
}

/** The mark beside a lead source: the channel's own icon, Google's for Google Ads, a plain glyph for the rest. */
function SourceMark({ label }: { label: string }) {
  const channel = toChannelKey(label === "Instagram DM" ? "instagram" : label);
  if (channel) return <ChannelIcon channel={channel} size={16} />;
  if (label === "Google Ads") return <GoogleIcon size={16} />;
  return <MIcon name={label === "Referral" ? "users" : "globe"} size={16} className="text-zinc-500" />;
}

/** One horizontal bar row, as the reports page draws them. */
function BarRow({ label, fraction, value, sub }: { label: string; fraction: number; value: string; sub: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="flex w-[140px] shrink-0 items-center gap-2 text-[#111111]">
        <span className="flex w-4 shrink-0 justify-center"><SourceMark label={label} /></span>
        <span className="truncate">{label}</span>
      </span>
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-zinc-100">
        <div className="h-full rounded-full" style={{ width: `${Math.max(fraction * 100, 2)}%`, background: BLUE }} />
      </div>
      <span className="w-[76px] shrink-0 text-right tabular-nums text-[#111111]">{value}</span>
      <span className="w-[52px] shrink-0 text-right text-xs tabular-nums text-[#74746f]">{sub}</span>
    </div>
  );
}

function Kpi({ label, value, sub, icon }: { label: string; value: string; sub: string; icon: ReactNode }) {
  return (
    <div className="bg-white px-4 py-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-xs text-zinc-500">{label}</p>
        <span className="text-zinc-400">{icon}</span>
      </div>
      <p className="mt-1 text-xl font-semibold tabular-nums text-[#111111]">{value}</p>
      <p className="mt-0.5 text-xs text-[#74746f]">{sub}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Screen                                                               */
/* ------------------------------------------------------------------ */

export function AnalyticsOverviewScreen() {
  const maxSource = Math.max(...SOURCES.map((s) => s.value));
  const totalRevenue = MONTHS.reduce((a, m) => a + m.value, 0);
  const totalWon = MONTHS.reduce((a, m) => a + m.won, 0);
  return (
    <AppShell active="Analytics" title="Analytics" crumbs={["Analytics", "Pipeline"]}>
      <div className="mx-auto h-full w-full max-w-[1360px] px-8 pt-7">
        <PageTitle title="Analytics" description="View per-channel analytics for this project." />

        <UnderlineTabs
          className="mt-6"
          active={3}
          items={[
            { label: "WhatsApp", icon: <ChannelIcon channel="whatsapp" size={16} /> },
            { label: "Email", icon: <ChannelIcon channel="email" size={16} /> },
            { label: "SMS", icon: <ChannelIcon channel="sms" size={16} /> },
            { label: "Pipeline", icon: <OIcon name="funnel" size={16} /> },
            { label: "Ad campaigns", icon: <MIcon name="megaphone" size={16} /> },
          ]}
        />

        {/* Totals for the last 30 days, in the app's gap-px stat strip. */}
        <div className="mt-6 grid grid-cols-4 gap-px overflow-hidden rounded-[12px] border border-zinc-200 bg-zinc-200">
          <Kpi label="Messages sent" value="12,430" sub="WhatsApp, email and SMS · last 30 days" icon={<MIcon name="send" size={16} />} />
          <Kpi label="Delivery rate" value="97%" sub="12,079 delivered" icon={<OIcon name="percent" size={16} />} />
          <Kpi label="Replies" value="2,105" sub="17% of delivered" icon={<MIcon name="reply" size={16} />} />
          <Kpi label="Open pipeline" value="$46,657" sub="15 open deals" icon={<OIcon name="funnel" size={16} />} />
        </div>

        <div className="mt-6 grid gap-6" style={{ gridTemplateColumns: "700px 1fr" }}>
          <SectionCard
            title="Revenue (won value)"
            subtitle="Closed-won deal value per month."
            right={
              <div className="text-right">
                <div className="text-2xl font-semibold tabular-nums leading-none text-[#111111]">{usd(totalRevenue)}</div>
                <div className="mt-1 text-xs text-[#74746f]">{totalWon} deals won</div>
              </div>
            }
          >
            <RevenueColumns width={658} />
          </SectionCard>

          <SectionCard title="Revenue by source" subtitle="Where the won deals came from.">
            <div className="flex flex-col gap-[10px] pt-1">
              {SOURCES.map((s) => (
                <BarRow key={s.label} label={s.label} fraction={s.value / maxSource} value={usd(s.value)} sub={`${s.won} won`} />
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="mt-6 grid gap-6" style={{ gridTemplateColumns: "700px 1fr" }}>
          <SectionCard
            title="Messages sent per day"
            subtitle="Last 30 days, by channel."
            right={
              <div className="flex items-center gap-4 text-xs text-[#74746f]">
                <LegendItem color={WA} label="WhatsApp" />
                <LegendItem color={EMAIL} label="Email" />
                <LegendItem color={SMS} label="SMS" />
              </div>
            }
          >
            <VolumeColumns width={658} />
          </SectionCard>

          <SectionCard title="Delivery by channel" subtitle="Sent, delivered and what happened next.">
            <div className="grid grid-cols-3 gap-6">
              {CHANNELS.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-zinc-100">
                      <ChannelIcon channel={c.name} size={16} />
                    </span>
                    <span className="text-sm font-medium text-[#111111]">{c.name}</span>
                  </div>
                  <div className="mt-3 text-xs tabular-nums text-[#74746f]">
                    {c.delivered.toLocaleString("en-US")} of {c.sent.toLocaleString("en-US")} delivered
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div className="h-full rounded-full" style={{ width: `${(c.delivered / c.sent) * 100}%`, background: BLUE }} />
                  </div>
                  <div className="mt-3 divide-y divide-zinc-100">
                    {c.stats.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between py-1.5 text-xs">
                        <span className="text-[#74746f]">{k}</span>
                        <span className="text-sm font-semibold tabular-nums text-[#111111]">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
