import type { ReactNode } from "react";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { AppShell, Btn, PageHeader } from "../kit";
import { MIcon, type MIconName } from "../icons";
import { OIcon, SmallBtn, sheet } from "./ops-kit";

/* Billing for a workspace on the Business plan: the plan and its renewal, one credit bucket per
   channel (email, SMS, AI, voice) with what the plan adds each month, and the note that WhatsApp and
   social messages use no credits. Plan name, price and monthly credits are the Business plan from
   the pricing page ($79 a month: 24,000 email, 700 SMS, 1,500 AI and 120 voice credits). */

const BUCKETS: { channel?: ChannelKey; icon?: MIconName; label: string; balance: string; included: string; purpose: string }[] = [
  { channel: "email", label: "Email", balance: "17,240", included: "+24,000/mo included", purpose: "1 credit = 1 email sent" },
  { channel: "sms", label: "SMS", balance: "548", included: "+700/mo included", purpose: "1 credit = 1 US/Canada SMS segment · more for other countries" },
  { icon: "sparkle", label: "AI", balance: "1,312", included: "+1,500/mo included", purpose: "1 credit = 1 AI action (or 1 prospecting lead)" },
  { channel: "voice", label: "Voice", balance: "96", included: "+120/mo included", purpose: "1 credit = 1 US/Canada call minute · more for other countries" },
];

const PAYMENTS = [
  { date: "Dec 13, 2026", what: "Subscription payment", amount: "$79.00" },
  { date: "Nov 13, 2026", what: "Subscription payment", amount: "$79.00" },
  { date: "Oct 13, 2026", what: "Subscription payment", amount: "$79.00" },
  { date: "Sep 13, 2026", what: "Subscription payment", amount: "$79.00" },
];

function IconTile({ children }: { children: ReactNode }) {
  return <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-zinc-100 text-zinc-600">{children}</div>;
}

function UsageStat({ label, value, max, hint }: { label: string; value: string; max?: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-2 bg-white px-4 py-3.5">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="text-xl font-semibold tabular-nums text-[#111111]">
        {value}
        {max ? <span className="text-sm font-normal text-[#74746f]"> / {max}</span> : null}
      </p>
      {hint ? <p className="text-xs text-[#74746f]">{hint}</p> : null}
    </div>
  );
}

export function BillingCreditsScreen() {
  return (
    <AppShell active="Billing" title="Billing">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader title="Billing" description="Manage your subscription, credits, and invoices." />

        {/* Plan and status */}
        <div className="flex items-center justify-between rounded-[12px] border border-zinc-200 bg-white p-5">
          <div className="flex items-center gap-4">
            <IconTile>
              <OIcon name="credit-card" size={20} />
            </IconTile>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-base font-medium text-[#111111]">Business</p>
                <span className="text-sm text-[#74746f]">· monthly</span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-zinc-100 px-2 py-0.5 text-[11.5px] font-medium text-zinc-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0526D9]" />
                  Active
                </span>
              </div>
              <p className="text-sm text-[#74746f]">Renews Jan 13, 2027</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Btn variant="primary">
              Change plan
              <MIcon name="caret-down" size={16} />
            </Btn>
            <Btn>
              <OIcon name="external" size={16} />
              Billing portal
            </Btn>
            <Btn>
              <OIcon name="x-circle" size={16} />
              Cancel
            </Btn>
          </div>
        </div>

        {/* Credits: one bucket per channel */}
        <div className="flex flex-col gap-5 rounded-[12px] border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <IconTile>
                <OIcon name="wallet" size={20} />
              </IconTile>
              <div>
                <p className="text-base font-medium text-[#111111]">Credits</p>
                <p className="text-sm text-[#74746f]">Each channel has its own bucket. Top up any bucket any time.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Btn>Auto-recharge · Off</Btn>
              <Btn variant="primary">
                <MIcon name="bolt" size={16} />
                Top up
              </Btn>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-px overflow-hidden rounded-[10px] border border-zinc-200 bg-zinc-200">
            {BUCKETS.map((b) => (
              <div key={b.label} className="flex flex-col gap-1.5 bg-white p-4">
                <div className="flex items-center gap-1.5 text-[#74746f]">
                  {b.channel ? <ChannelIcon channel={b.channel} size={14} /> : b.icon ? <MIcon name={b.icon} size={14} /> : null}
                  <span className="text-xs font-medium">{b.label}</span>
                </div>
                <p className="text-xl font-semibold tabular-nums text-[#111111]">{b.balance}</p>
                <p className="text-[11px] font-medium text-[#0526D9]">{b.included}</p>
                <p className="text-[11px] leading-tight text-[#74746f]">{b.purpose}</p>
                <p className="mt-auto self-start pt-1 text-[11px] font-medium text-[#0526D9]">+ Top up</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 text-xs font-medium text-[#74746f]">
            Credits per SMS / call minute by country
            <MIcon name="caret-down" size={14} />
          </div>

          <p className="text-xs text-[#74746f]">
            Credits fund SMS, Voice, Email &amp; AI. WhatsApp &amp; social messages run on your own Meta account — Meta bills you directly, so they use no credits.
          </p>
        </div>

        {/* Plan usage */}
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[12px] border border-zinc-200 bg-zinc-200">
          <UsageStat label="Campaigns this month" value="7" max="unlimited" />
          <UsageStat label="Plan seats" value="—" hint="Manage seats in Team settings" />
          <UsageStat label="Plan contacts cap" value="—" max="100,000" hint="Across email + SMS + WhatsApp" />
        </div>

        {/* Payments and invoices */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#111111]">Payments &amp; invoices</p>
              <p className="text-xs text-[#74746f]">All charges for subscriptions and credit top-ups</p>
            </div>
            <SmallBtn>Sync from Razorpay</SmallBtn>
          </div>
          <div className={sheet.surface}>
            <table className={sheet.table}>
              <thead className={sheet.thead}>
                <tr>
                  <th className={sheet.th}>Date</th>
                  <th className={sheet.th}>Description</th>
                  <th className={sheet.th}>Amount</th>
                  <th className={`${sheet.th} !text-right`}>Invoice</th>
                </tr>
              </thead>
              <tbody className={sheet.tbody}>
                {PAYMENTS.map((p) => (
                  <tr key={p.date}>
                    <td className={`${sheet.td} tabular-nums`}>{p.date}</td>
                    <td className={`${sheet.td} font-medium`}>{p.what}</td>
                    <td className={`${sheet.td} font-medium tabular-nums`}>{p.amount}</td>
                    <td className={`${sheet.td} text-right`}>
                      <span className="inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-medium text-zinc-700">
                        <OIcon name="external" size={14} />
                        Invoice
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
