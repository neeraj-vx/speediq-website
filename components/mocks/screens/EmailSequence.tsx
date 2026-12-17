import type { ReactNode } from "react";

import { ChannelIcon } from "@/components/channels/channel-icon";

import { AppShell, Btn, SelectField, Toggle } from "../kit";
import { MIcon } from "../icons";
import { GhostIcon, InputBox, OIcon, TextBox } from "./ops-kit";

/* One email sequence in the builder: an enrollment summary, the exit conditions, then the steps as
   a timeline. Each step shows how long it waits, and the message for its channel. The column is
   768px wide and centred, as on the real page. */

type Step = {
  delay: number;
  unit: "minutes" | "hours" | "days";
  wait: string;
  channel: "Email" | "SMS" | "WhatsApp";
  stats: string;
  subject?: string;
  body: string;
};

const STEPS: Step[] = [
  {
    delay: 0,
    unit: "minutes",
    wait: "Send immediately after enrollment",
    channel: "Email",
    stats: "5 sent · 0 skipped · 0 failed",
    subject: "Thanks for contacting Brightwater",
    body: "Hi {{first_name}}, thanks for reaching out to Brightwater Home Services. A technician will be in touch shortly to confirm a time that works for you.",
  },
  {
    delay: 1,
    unit: "days",
    wait: "Wait, then send after 1 day",
    channel: "Email",
    stats: "3 sent · 0 skipped · 0 failed",
    subject: "Your Brightwater estimate",
    body: "Hi {{first_name}}, here is what to expect from your visit and how our pricing works. A diagnostic visit is $79 and it is applied to any repair.",
  },
  {
    delay: 2,
    unit: "days",
    wait: "Wait, then send after 2 days",
    channel: "SMS",
    stats: "2 sent · 0 skipped · 0 failed",
    body: "Hi {{first_name}}, it's Brightwater. Still need a hand with your AC or plumbing? Reply here and we'll find a time.",
  },
];

function Label({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-2 text-xs font-medium leading-none text-[#74746f]">{children}</div>;
}

function StepBlock({ n, s }: { n: number; s: Step }) {
  return (
    <li className="relative pb-6">
      <span className="absolute -left-[31px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0526D9] text-[10px] font-semibold tabular-nums text-white">
        {n}
      </span>

      {/* Wait chip, the delay editor and the move / delete buttons */}
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
          <MIcon name="clock" size={14} />
          {s.wait}
        </span>
        <span className="flex items-center gap-1.5">
          <InputBox className="w-20">{s.delay}</InputBox>
          <SelectField className="justify-between">{s.unit}</SelectField>
        </span>
        <div className="ml-auto flex items-center gap-0.5">
          <GhostIcon className={n === 1 ? "opacity-30" : ""}>
            <OIcon name="arrow-up" size={16} />
          </GhostIcon>
          <GhostIcon>
            <OIcon name="arrow-down" size={16} />
          </GhostIcon>
          <GhostIcon>
            <MIcon name="trash" size={16} />
          </GhostIcon>
        </div>
      </div>

      {/* Channel and message */}
      <div className="flex flex-col gap-3 rounded-[12px] border border-zinc-200 bg-white p-4">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-sm font-medium text-[#111111]">
            <ChannelIcon channel={s.channel} size={16} />
            {s.channel}
          </span>
          <SelectField className="justify-between">
            <ChannelIcon channel={s.channel} size={16} />
            {s.channel}
          </SelectField>
          <span className="ml-auto text-xs text-[#74746f]">{s.stats}</span>
        </div>
        {s.channel === "Email" ? (
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1.5">
              <Label>Subject</Label>
              <InputBox className="h-9">{s.subject}</InputBox>
            </div>
            <TextBox style={{ height: 78 }}>{s.body}</TextBox>
          </div>
        ) : (
          <TextBox style={{ height: 58 }}>{s.body}</TextBox>
        )}
      </div>
    </li>
  );
}

export function EmailSequenceScreen() {
  return (
    <AppShell active="Workflows" crumbs={["Workflows", "Sequences", "Details"]}>
      <div className="mx-auto flex w-[768px] flex-col gap-6 pt-7">
        {/* Header */}
        <div className="flex items-center gap-3">
          <GhostIcon>
            <MIcon name="arrow-left" size={20} />
          </GhostIcon>
          <InputBox className="h-9 w-[320px] font-medium">New lead nurture</InputBox>
          <div className="ml-auto flex items-center gap-3">
            <span className="flex items-center gap-2 text-sm text-[#74746f]">
              <Toggle on />
              Active
            </span>
            <Btn variant="primary" className="opacity-50">
              Saved
            </Btn>
            <GhostIcon>
              <MIcon name="trash" size={16} />
            </GhostIcon>
          </div>
        </div>

        {/* Enrollment summary */}
        <div className="flex items-center gap-4 rounded-[12px] border border-zinc-200 bg-white p-4 text-sm">
          <span>
            <strong className="font-semibold tabular-nums text-[#111111]">3</strong> <span className="text-[#74746f]">active</span>
          </span>
          <span>
            <strong className="font-semibold tabular-nums text-[#111111]">1</strong> <span className="text-[#74746f]">completed</span>
          </span>
          <span>
            <strong className="font-semibold tabular-nums text-[#111111]">1</strong> <span className="text-[#74746f]">exited</span>
          </span>
          <span className="ml-auto text-[#74746f]">Enroll leads from the Leads page or an automation.</span>
        </div>

        {/* Exit conditions */}
        <section className="flex flex-col gap-3 rounded-[12px] border border-zinc-200 bg-white p-5">
          <div className="text-sm font-semibold text-[#111111]">Leads leave this sequence when…</div>
          <div className="flex flex-col gap-2.5">
            {[
              ["They reply on any channel", true],
              ["Their pipeline stage changes", false],
              ["They unsubscribe or opt out", true],
            ].map(([label, on]) => (
              <label key={String(label)} className="flex items-center gap-2.5 text-sm text-[#42423f]">
                <Toggle on={Boolean(on)} />
                {label}
              </label>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="flex flex-col">
          <div className="mb-3 text-sm font-semibold text-[#111111]">Steps</div>
          <ol className="relative flex flex-col border-l border-zinc-200 pl-5">
            {STEPS.map((s, i) => (
              <StepBlock key={s.wait} n={i + 1} s={s} />
            ))}
          </ol>
        </section>
      </div>
    </AppShell>
  );
}
