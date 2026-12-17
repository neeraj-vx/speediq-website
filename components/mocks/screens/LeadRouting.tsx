import type { ReactNode } from "react";

import { AppShell, Avatar, Btn, PageHeader } from "../kit";
import { AppCard, Check, Field, Ph, SelectBox, TextBox } from "./crm-kit";

/* Lead routing, with a rule open for editing: the four steps the app walks you through (name and
   pipeline, which leads, how to share them, who gets them). The rule is applied to the Sales
   pipeline and splits paid-ad leads by capacity. The sidebar has a Lead Routing row under
   Automation in the app; the shared sidebar here does not, so Workflows is highlighted. */

function StepHead({ n, title, hint }: { n: number; title: string; hint?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[12px] font-semibold tabular-nums text-zinc-600">{n}</span>
      <div className="min-w-0">
        <div className="text-[14px] font-semibold leading-5 text-[#111827]">{title}</div>
        {hint ? <div className="mt-0.5 text-[12px] leading-4 text-[#6b7280]">{hint}</div> : null}
      </div>
    </div>
  );
}

function Step({ children, first = false }: { children: ReactNode; first?: boolean }) {
  return <div className={`flex flex-col gap-3 ${first ? "" : "border-t border-zinc-100 pt-6"}`}>{children}</div>;
}

const STRATEGIES = [
  { title: "Take turns", desc: "Spread leads evenly across the team.", on: false },
  { title: "By capacity", desc: "Give some people more leads than others.", on: true },
  { title: "One person", desc: "Always assign to a single rep.", on: false },
];

const MEMBERS = [
  { name: "Taylor Brooks", email: "taylor.brooks@brightwater.example", weight: 3 },
  { name: "Riley Chen", email: "riley.chen@brightwater.example", weight: 2 },
  { name: "Sam Ortega", email: "sam.ortega@brightwater.example", weight: 1 },
  { name: "Maya Collins", email: "maya.collins@brightwater.example", weight: 0 },
];

export function LeadRoutingScreen() {
  return (
    <AppShell active="Workflows" title="Lead Routing">
      <div className="mx-auto h-full w-full max-w-[1360px] px-8 pt-7">
        <div className="flex items-start gap-3">
          <span className="mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] text-zinc-500">
            <Ph name="arrow-left" size={20} />
          </span>
          <PageHeader
            className="min-w-0 flex-1"
            title="Lead routing"
            description="Automatically assign new leads to the right person."
            help
          />
        </div>

        <AppCard className="mt-6">
          <div className="flex flex-col gap-6 p-5">
            <div className="text-[14px] font-semibold leading-5 text-[#111827]">Edit rule</div>

            <Step first>
              <StepHead n={1} title="Name this rule" hint="Just a label so you can recognise it later." />
              <div className="grid grid-cols-2 gap-4 pl-9">
                <Field label="Rule name" strong>
                  <TextBox>Paid ads, split by capacity</TextBox>
                </Field>
                <Field label="Pipeline" strong>
                  <SelectBox>Sales</SelectBox>
                </Field>
              </div>
            </Step>

            <Step>
              <StepHead n={2} title="Which leads should it apply to?" hint="Leave empty to apply to every new lead." />
              <div className="pl-9">
                <div className="flex items-center gap-2 rounded-[12px] border border-zinc-200 bg-zinc-50 px-3 py-2.5">
                  <span className="min-w-0 flex-1 text-[14px] leading-5 text-[#111827]">Source is any of Google Ads, Meta Ads</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] text-zinc-500">
                    <Ph name="dots-three-vertical" size={16} />
                  </span>
                </div>
              </div>
            </Step>

            <Step>
              <StepHead n={3} title="How should leads be shared?" hint="Pick how new leads get spread across your team." />
              <div className="grid grid-cols-3 gap-3 pl-9">
                {STRATEGIES.map((s) => (
                  <div
                    key={s.title}
                    className={`flex flex-col items-start gap-1.5 rounded-[16px] p-4 ${
                      s.on ? "bg-[#0526d9]/5 ring-2 ring-[#0526d9]" : "bg-white ring-1 ring-zinc-200"
                    }`}
                  >
                    <span className="text-[14px] font-medium leading-5 text-[#111827]">{s.title}</span>
                    <span className="text-[12px] leading-[19.5px] text-[#6b7280]">{s.desc}</span>
                  </div>
                ))}
              </div>
            </Step>

            <Step>
              <StepHead n={4} title="Who should get them?" hint="Pick people, then set how many leads each should get relative to the others." />
              <div className="flex flex-col gap-2 pl-9">
                {MEMBERS.map((m) => {
                  const on = m.weight > 0;
                  return (
                    <div
                      key={m.name}
                      className={`flex items-center gap-3 rounded-[12px] p-3 ${on ? "bg-[#0526d9]/5 ring-2 ring-[#0526d9]" : "bg-white ring-1 ring-zinc-200"}`}
                    >
                      <Check on={on} />
                      <Avatar name={m.name} size={32} />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-[14px] font-medium leading-5 text-[#111827]">{m.name}</span>
                        <span className="truncate text-[12px] leading-4 text-[#6b7280]">{m.email}</span>
                      </span>
                      {on ? (
                        <span className="flex items-center gap-1.5">
                          <span className="text-[12px] text-[#6b7280]">weight</span>
                          <span className="flex h-8 w-16 items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px]">{m.weight}</span>
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </Step>

            <div className="flex items-center justify-end gap-2 border-t border-zinc-100 pt-4">
              <Btn>Cancel</Btn>
              <Btn variant="primary">Save rule</Btn>
            </div>
          </div>
        </AppCard>
      </div>
    </AppShell>
  );
}
