import type { ReactNode } from "react";

import { AppShell, PageHeader, PillTabs, SelectField } from "../kit";
import { UnderlineTabs } from "./crm-kit";

/* Lead reports. In the app they now live under Analytics, on the Pipeline tab, so the sidebar
   highlights Analytics and the top bar reads Analytics > Pipeline. This is the Funnel report:
   open leads per stage with count and value, then what has been won. The numbers are the
   pipeline board's (open $46,657 over 15 deals, won $9,720 over 2). */

const STAGES = [
  { name: "New", count: 5, value: "$14,830", fraction: 1 },
  { name: "Contacted", count: 4, value: "$2,699", fraction: 0.8 },
  { name: "Qualified", count: 3, value: "$12,528", fraction: 0.6 },
  { name: "Proposal", count: 3, value: "$16,600", fraction: 0.6 },
];

function Section({ title, subtitle, children, className = "" }: { title: string; subtitle: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[16px] border border-zinc-200 bg-white p-5 ${className}`}>
      <div>
        <div className="text-[14px] font-semibold leading-5 text-[#111827]">{title}</div>
        <div className="mt-0.5 text-[12px] leading-4 text-[#6b7280]">{subtitle}</div>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function LeadReportsScreen() {
  return (
    <AppShell active="Analytics" crumbs={["Analytics", "Pipeline"]}>
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader title="Analytics" description="View per-channel analytics for this project." />

        <UnderlineTabs
          active={3}
          items={[
            { label: "WhatsApp", channel: "whatsapp" },
            { label: "Email", channel: "email" },
            { label: "SMS", channel: "sms" },
            { label: "Pipeline", icon: "funnel-simple" },
            { label: "Ad campaigns", icon: "megaphone" },
          ]}
        />

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <PillTabs
              active={0}
              items={[{ label: "Funnel" }, { label: "Win-Loss" }, { label: "Revenue" }, { label: "Forecast" }, { label: "ROAS" }, { label: "Rotting" }]}
            />
            <SelectField className="w-auto">Default pipeline</SelectField>
          </div>

          <Section title="Pipeline funnel" subtitle="Open leads per stage — count and value.">
            <div className="flex flex-col gap-2.5">
              {STAGES.map((s) => (
                <div key={s.name} className="flex items-center gap-3 text-[14px] leading-5">
                  <span className="w-36 shrink-0 truncate text-[#111827]">{s.name}</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-zinc-100">
                    <div className="h-full rounded-full bg-[#0526d9]" style={{ width: `${s.fraction * 100}%` }} />
                  </div>
                  <span className="w-32 shrink-0 text-right tabular-nums text-[#111827]">{s.value}</span>
                  <span className="w-20 shrink-0 text-right text-[12px] tabular-nums text-[#6b7280]">{s.count} leads</span>
                </div>
              ))}
            </div>
          </Section>

          <div className="grid grid-cols-2 gap-6">
            <Section title="Won" subtitle="All time, this pipeline.">
              <div className="flex items-baseline gap-3">
                <span className="text-[24px] font-semibold leading-8 tabular-nums text-[#0526d9]">2</span>
                <span className="text-[14px] text-[#6b7280]">$9,720</span>
              </div>
            </Section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
