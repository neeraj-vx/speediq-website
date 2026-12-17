"use client";

import { Fragment, useState } from "react";

import { ChannelIcon, toChannelKey, type ChannelKey } from "@/components/channels/channel-icon";
import { PillButton } from "@/components/site/pills";
import { formatMoney, isPlanId } from "@/lib/pricing/config";
import { billingIntentHref, signUpThenHref, type BillingIntent } from "@/lib/pricing/checkout-intent";
import {
  TOPUP_MAX,
  isTopUpBucket,
  itemPriceCents,
  normalizeItems,
  snapTopUpAmount,
  totalCredits,
} from "@/lib/pricing/topup-items";
import {
  PLAN_SECTIONS,
  tierBlurb,
  type FeatureCell as Cell,
  type PlanShape,
} from "@/lib/pricing/plan-features";

import type { CreditType } from "@/lib/pricing/config";

/**
 * A marketing tier: the shared feature shape plus the FIXED subscription prices
 * and included monthly credit allotment that drive the card headline. Prices are
 * nullable because the DB columns are.
 */
export interface PricingTier extends PlanShape {
  price_usd_monthly: number | null;
  price_usd_yearly: number | null;
  monthly_credits: number | null;
  monthly_credits_email: number | null;
  monthly_credits_sms: number | null;
  monthly_credits_ai: number | null;
  monthly_credits_voice: number | null;
}

// NOTE: nothing inside this component may use the landing `.reveal` scroll
// animation (the old landing had one; keep className static): any state change that
// alters an element's className makes React rewrite the attribute and drop that
// class, snapping the element back to opacity 0 (cards vanished when the slider
// crossed a tier boundary).

type Cycle = "monthly" | "yearly";
const num = (n: number) => n.toLocaleString("en-US");

type TableRow = { label: string; cell: (t: PricingTier) => Cell; channel?: ChannelKey | null };
type TableSection = { title: string; note?: string; rows: TableRow[] };

/** A monthly allotment as a table cell: the number, or a dash when the plan has none of that bucket. */
const creditCell = (n: number | null): Cell => ((n ?? 0) > 0 ? { kind: "text", value: num(n as number) } : { kind: "dash" });

/**
 * The comparison table: the monthly credit allotments first, then the shared plan sections. Credits are
 * rows here (not a block inside each card) so every plan lines up, and a plan without a bucket shows a dash
 * like it does for a channel, instead of a shorter card with a hole in it.
 */
const SECTIONS: TableSection[] = [
  {
    title: "Credits every month",
    note: "Run out? Top up any bucket at any time.",
    rows: [
      { label: "Email credits", channel: "email", cell: (t) => creditCell(t.monthly_credits_email) },
      { label: "SMS credits", channel: "sms", cell: (t) => creditCell(t.monthly_credits_sms) },
      { label: "AI credits", cell: (t) => creditCell(t.monthly_credits_ai) },
      { label: "Voice credits", channel: "voice", cell: (t) => creditCell(t.monthly_credits_voice) },
    ],
  },
  // The shared plan sections; in "Channels" each row is a channel, so it carries that channel's icon.
  ...PLAN_SECTIONS.map((section) => ({
    title: section.title,
    rows: section.rows.map((row): TableRow => ({
      label: row.label,
      cell: row.cell,
      channel: section.key === "channels" ? toChannelKey(row.key) : null,
    })),
  })),
];

/** The plan we spotlight as the popular pick (replaces the old slider-active tier). */
const RECOMMENDED_TIER = "pro";

/** Plan/total amounts, whole dollars when exact (cents only when needed). */
const money = (amount: number) => formatMoney(amount);

/**
 * A top-up bucket as shown in the estimator: its per-credit USD price plus
 * top-up bounds, straight from credit_type_pricing. SMS/Voice/Email/AI are each
 * priced separately, so the estimator prices exactly the bucket you pick.
 */
export interface CreditTypeOption {
  credit_type: string;
  credit_value_usd_cents: number;
  min_topup: number;
  topup_step: number;
}

/** Short pill labels (the DB labels are "Email credits", "SMS credits", …). */
const BUCKET_SHORT: Record<string, string> = {
  email: "Email",
  sms: "SMS",
  ai: "AI",
  voice: "Voice",
};

/** Used only if the DB returns no buckets — mirrors the credit_type_pricing seed. */
const FALLBACK_BUCKETS: CreditTypeOption[] = [
  { credit_type: "email", credit_value_usd_cents: 0.18, min_topup: 500, topup_step: 500 },
  { credit_type: "sms", credit_value_usd_cents: 1.66, min_topup: 100, topup_step: 50 },
  { credit_type: "ai", credit_value_usd_cents: 1.2, min_topup: 100, topup_step: 50 },
  { credit_type: "voice", credit_value_usd_cents: 2.8, min_topup: 100, topup_step: 50 },
];

/** What the top-up buys you, as the short checklist beside the estimator. */
const TOPUP_FACTS = [
  "Bought together in one payment",
  "Any time, no plan change",
  "Top-up credits never expire while your subscription is active",
];

/** A starting mix so the estimator shows a combined top-up out of the box. */
const DEFAULT_TOPUP: Record<string, number> = { email: 10_000, sms: 0, ai: 1_000, voice: 0 };

/** USD price to top up `credits` of a bucket (whole cents, as checkout charges). */
function bucketPrice(credits: number, b: CreditTypeOption): number {
  return itemPriceCents(credits, b.credit_value_usd_cents) / 100;
}

const bucketMax = (b: CreditTypeOption) => (isTopUpBucket(b.credit_type) ? TOPUP_MAX[b.credit_type] : 50_000);

export default function PricingCalculator({
  tiers,
  creditTypes,
}: {
  tiers: PricingTier[];
  creditTypes: CreditTypeOption[];
}) {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  // Every CTA continues to checkout in the app: the visitor signs up (or logs
  // in) there and lands on Billing with the choice preselected.
  const checkoutHref = (intent: BillingIntent) => signUpThenHref(billingIntentHref(intent));

  // One-time top-up estimator: each channel (email/sms/ai/voice) is its own
  // separately-priced bucket with its own slider; whatever is picked is bought
  // together in one payment — the same numbers as the in-app top-up.
  const buckets = (creditTypes.length ? creditTypes : FALLBACK_BUCKETS).filter((b) => isTopUpBucket(b.credit_type));
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      buckets.map((b) => [
        b.credit_type,
        snapTopUpAmount(DEFAULT_TOPUP[b.credit_type] ?? 0, { ...b, max: bucketMax(b) }),
      ]),
    ),
  );
  const topupItems = normalizeItems(
    buckets.map((b) => ({ creditType: b.credit_type as CreditType, credits: amounts[b.credit_type] ?? 0 })),
  );
  const topupTotal = money(
    buckets.reduce((sum, b) => sum + bucketPrice(amounts[b.credit_type] ?? 0, b), 0),
  );

  // How much cheaper the yearly price is than twelve monthly ones, read from the plan data.
  const savePct = (() => {
    const t = tiers.find((x) => x.price_usd_monthly && x.price_usd_yearly);
    return t ? Math.round((1 - (t.price_usd_yearly as number) / ((t.price_usd_monthly as number) * 12)) * 100) : 0;
  })();

  // Headline price for a tier at the chosen billing cycle.
  const tierPrice = (t: PricingTier): number | null =>
    cycle === "monthly" ? t.price_usd_monthly : t.price_usd_yearly;

  // The pieces below are used twice: once in the wide layout (cards as the table's column headers) and once
  // in the phone layout (cards stacked, then a compact table), so the two never drift apart.
  const renderCard = (t: PricingTier) => {
    const recommended = t.id === RECOMMENDED_TIER;
    const price = tierPrice(t);
    return (
      <div className={`flex h-full flex-col rounded-[16px] p-6 text-left ${recommended ? "bg-white ring-2 ring-accent" : "bg-[#eef0f3]"}`}>
        <div className="flex min-h-[26px] items-center justify-between">
          <span className="text-[16px] font-semibold capitalize text-ink">{t.name}</span>
          {recommended ? <span className="rounded-[6px] bg-accent px-2 py-1 text-[10px] font-semibold tracking-wide text-white">MOST POPULAR</span> : null}
        </div>
        <p className="mt-1 text-[13px] leading-5 text-muted lg:min-h-[40px]">{tierBlurb(t.id)}</p>

        <div className="mt-4">
          <div className="flex items-end gap-1.5">
            <span className="font-display text-[42px] [font-weight:400] leading-none tracking-[-0.03em] text-ink">{price != null ? money(price) : "–"}</span>
            {price != null && <span className="pb-1 text-[13px] text-muted">/ {cycle === "monthly" ? "mo" : "yr"}</span>}
          </div>
          <p className="mt-1.5 min-h-[18px] text-[12px] text-muted">
            {price != null && cycle === "yearly" ? `≈ ${money(Math.round(price / 12))} / mo, billed yearly` : "Billed monthly"}
          </p>
        </div>

        <PillButton
          href={checkoutHref({ kind: "plan", plan: isPlanId(t.id) ? t.id : "starter", cycle })}
          variant={recommended ? "primary" : "light"}
          icon={false}
          className="mt-5 w-full"
        >
          Get started
        </PillButton>
      </div>
    );
  };

  const renderRows = (compact: boolean) =>
    SECTIONS.map((section) => (
      <Fragment key={section.title}>
        <div className={`col-span-full border-t border-black/10 text-[12px] font-semibold uppercase tracking-wide text-muted ${compact ? "pb-2 pt-6" : "pb-3 pt-8"}`}>
          {section.title}
        </div>
        {section.rows.map((row) => (
          <Fragment key={row.label}>
            <div className={`flex items-center gap-2 border-t border-black/10 text-body ${compact ? "py-3 pr-2 text-[12.5px] leading-[1.35]" : "py-3.5 pr-8 text-[13px]"}`}>
              {row.channel ? <ChannelIcon channel={row.channel} className={compact ? "size-3.5 shrink-0" : "size-4 shrink-0"} /> : null}
              {row.label}
            </div>
            {tiers.map((t) => (
              <div
                key={t.id}
                className={`flex items-center justify-center border-t border-black/10 text-center ${compact ? "py-3" : "py-3.5"} ${t.id === RECOMMENDED_TIER ? "bg-[#f2f7fe]" : ""}`}
              >
                <CellView cell={row.cell(t)} />
              </div>
            ))}
          </Fragment>
        ))}
        {section.note ? (
          <div className={`col-span-full border-t border-black/10 text-muted ${compact ? "py-3 text-[11.5px] leading-[1.4]" : "py-3.5 text-[12.5px]"}`}>
            {section.note}
          </div>
        ) : null}
      </Fragment>
    ));

  const renderIntro = (narrow: boolean) => (
    <>
      <h2 className="font-display text-[30px] [font-weight:400] leading-[1.1] tracking-[-0.025em] text-ink sm:text-[34px]">Compare plans</h2>
      <p className="mt-2 text-[14px] text-muted">One fixed price per plan, credits included.</p>

      <div className="mt-6 inline-flex self-start rounded-[12px] bg-[#eef0f3] p-1">
        {(["monthly", "yearly"] as Cycle[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCycle(c)}
            className={`inline-flex h-10 items-center gap-2 rounded-[9px] px-4 text-[13.5px] font-medium capitalize transition-colors ${
              cycle === c ? "bg-white text-ink shadow-[0_1px_2px_rgba(10,30,90,0.14)]" : "text-body hover:text-ink"
            }`}
          >
            {c}
            {c === "yearly" && savePct > 0 ? <span className="rounded-[6px] bg-accent-soft px-1.5 py-0.5 text-[11px] font-semibold text-accent-ink">Save {savePct}%</span> : null}
          </button>
        ))}
      </div>

      <p className={`mt-5 text-[13px] leading-6 text-muted ${narrow ? "max-w-[260px]" : "max-w-xl"}`}>
        WhatsApp and social DMs do not use SpeedIQ credits. Platform and provider terms apply separately.
      </p>
    </>
  );

  return (
    <div className="w-full pb-12 pt-2 sm:pb-16">
      <div className="mx-auto w-full max-w-site px-5 sm:px-8">
        {tiers.length > 0 && (
          <>
            {/* Phones and tablets: the intro, the plans stacked, then a compact four-column table. */}
            <div className="lg:hidden">
              <div className="flex flex-col">{renderIntro(false)}</div>
              <div className="mt-8 grid grid-cols-1 gap-4">
                {tiers.map((t) => (
                  <div key={t.id}>{renderCard(t)}</div>
                ))}
              </div>
              <div className="mt-12">
                <div className="grid" style={{ gridTemplateColumns: "minmax(0,1.3fr) repeat(3, minmax(0,1fr))" }}>
                  <div />
                  {tiers.map((t) => (
                    <div
                      key={t.id}
                      className={`px-1 pb-3 pt-3 text-center font-display text-[15px] capitalize tracking-[-0.01em] text-ink ${t.id === RECOMMENDED_TIER ? "rounded-t-[10px] bg-[#f2f7fe]" : ""}`}
                    >
                      {t.name}
                    </div>
                  ))}
                  {renderRows(true)}
                </div>
              </div>
            </div>

            {/* Wide screens: the plans are the table's column headers, columns aligned. The left column carries the
                heading, the billing toggle and the credits note. The wrapper's padding leaves room for the recommended
                card's ring, since overflow-x-auto also clips vertically. */}
            <div className="hidden overflow-x-auto px-2 pb-3 pt-2 lg:block">
              <div className="grid min-w-[900px] items-stretch" style={{ gridTemplateColumns: "minmax(0,1.4fr) repeat(3, minmax(0,1fr))" }}>
                <div className="flex flex-col pr-8 pt-1">{renderIntro(true)}</div>
                {tiers.map((t) => (
                  <div key={t.id} className="px-2 pb-8">
                    {renderCard(t)}
                  </div>
                ))}
                {renderRows(false)}
              </div>
            </div>
          </>
        )}

        {/* Credit top-up estimator: what N credits cost as a one-time top-up. Copy and the facts on the left,
            the buckets in a white card on the right: one row per bucket (price, amount, rate, slider), then the total. */}
        <div className="mt-16 rounded-[20px] bg-[#eef0f3] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:items-start lg:gap-16">
            <div className="lg:max-w-md lg:pt-2">
              <h3 className="font-display text-[32px] [font-weight:400] leading-[1.1] tracking-[-0.025em] text-ink sm:text-[34px]">
                Need more credits?
              </h3>
              <p className="mt-3 text-[14px] leading-7 text-muted">
                SMS, voice, email and AI each have their own credit bucket, priced separately. Slide each one to the
                amount you want.
              </p>
              <ul className="mt-6 flex flex-col gap-3.5">
                {TOPUP_FACTS.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 text-[14px] leading-6 text-body">
                    <CheckBadge className="mt-0.5 shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] bg-white p-5 sm:p-7">
              {/* One slider per bucket: each priced separately, bought together */}
              <div className="divide-y divide-black/10">
                {buckets.map((b) => {
                  const value = amounts[b.credit_type] ?? 0;
                  const max = bucketMax(b);
                  const pct = Math.round((value / max) * 100);
                  const label = BUCKET_SHORT[b.credit_type] ?? b.credit_type;
                  return (
                    <div key={b.credit_type} className="py-5 first:pt-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                          <ChannelIcon channel={b.credit_type} className="size-4 shrink-0" />
                          {label}
                        </span>
                        <span className={`font-display text-[22px] [font-weight:400] leading-none tracking-[-0.02em] ${value > 0 ? "text-ink" : "text-faint"}`}>
                          {value > 0 ? money(bucketPrice(value, b)) : "–"}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between gap-4 text-[12.5px]">
                        <span className={value > 0 ? "font-medium text-body" : "text-muted"}>
                          {value > 0 ? `${num(value)} credits` : "None selected"}
                        </span>
                        <span className="text-faint">≈ {money(bucketPrice(1000, b))} / 1,000</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={max}
                        step={b.topup_step}
                        value={value}
                        onChange={(e) =>
                          setAmounts((prev) => ({
                            ...prev,
                            [b.credit_type]: snapTopUpAmount(Number(e.target.value), { ...b, max }),
                          }))
                        }
                        aria-label={`${label} top-up credits`}
                        className="credit-slider mt-4 h-1.5 w-full cursor-pointer rounded-full"
                        style={{
                          background: `linear-gradient(to right, #136cfc 0%, #136cfc ${pct}%, #dde1e7 ${pct}%, #dde1e7 100%)`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex items-end justify-between gap-4 border-t border-black/10 pt-5">
                <div>
                  <p className="text-[12.5px] text-muted">One-time total</p>
                  <p className="mt-0.5 text-[14px] font-medium text-ink">
                    {topupItems.length > 0 ? `${num(totalCredits(topupItems))} credits` : "Pick at least one bucket"}
                  </p>
                </div>
                <span className="font-display text-[34px] [font-weight:400] leading-none tracking-[-0.025em] text-ink">{topupTotal}</span>
              </div>
              {topupItems.length > 0 ? (
                <PillButton href={checkoutHref({ kind: "topup", items: topupItems })} variant="primary" icon={false} className="mt-5 w-full">
                  Buy these credits for {topupTotal}
                </PillButton>
              ) : (
                <span className="mt-5 inline-flex h-11 w-full cursor-not-allowed items-center justify-center rounded-[9px] bg-[#cfd3da] text-[15px] font-medium text-white">
                  Buy credits
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The small blue tick used in the table cells and the top-up checklist. */
function CheckBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-accent-soft ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 text-accent">
        <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function CellView({ cell }: { cell: Cell }) {
  if (cell.kind === "check") return <CheckBadge />;
  if (cell.kind === "dash") return <span className="text-faint">–</span>;
  return <span className="text-[13px] font-medium text-ink">{cell.value}</span>;
}
