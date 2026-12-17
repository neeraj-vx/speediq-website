import type { ReactNode } from "react";

import { ChannelIcon } from "@/components/channels/channel-icon";

import { AppShell } from "../kit";
import { MIcon } from "../icons";
import { AppBadge, AppCard, Field, Ph, SelectBox, TextBox } from "./crm-kit";

/* A lead record (the full page, /dashboard/leads/<id>): a single column of cards. The page is
   scrolled down to the bottom of the Details card, so the email engagement and the Activity
   timeline fill the window; above it sit the contact header with its action bar, the Lead
   fields, the customer's Operations record and the tags. */

type Entry = {
  type: string;
  channel?: string;
  direction?: "in" | "out";
  body?: string;
  at: string;
  call?: boolean;
};

/* The cross-channel timeline of one customer, newest first: WhatsApp, a call, email and the
   system events (assignment, tag, booking, task) all land on the same record. */
const ENTRIES: Entry[] = [
  { type: "Task Created", body: "Confirm 2-4 pm window and tech assignment", at: "12/15/2026, 12:12:06 PM" },
  {
    type: "Message Out",
    channel: "email",
    direction: "out",
    body: "Hi Daniela, you're booked for a diagnostic visit today between 2 and 4 pm at 4418 Oakmont Dr. Marco will text you when he's on the way.",
    at: "12/15/2026, 12:09:06 PM",
  },
  { type: "Booking Created", body: "Diagnostic visit booked for today, 2:00 to 4:00 pm", at: "12/15/2026, 12:08:06 PM" },
  { type: "Message In", channel: "whatsapp", direction: "in", body: "2 to 4 works. The address is 4418 Oakmont Dr", at: "12/15/2026, 12:07:06 PM" },
  { type: "Note", body: "Unit is about 12 years old. Customer wants a repair price before deciding on replacement.", at: "12/15/2026, 12:05:06 PM" },
  { type: "Call", channel: "voice", direction: "out", body: "Call · 189s (~3m)", at: "12/15/2026, 12:00:06 PM", call: true },
  {
    type: "Message Out",
    channel: "whatsapp",
    direction: "out",
    body: "Thanks, that's helpful. We have a technician open between 2 and 4 pm today. The diagnostic visit is $79 and it's applied to any repair. Would that window work?",
    at: "12/15/2026, 11:56:06 AM",
  },
  { type: "Message In", channel: "whatsapp", direction: "in", body: "It's running but just blowing warm air", at: "12/15/2026, 11:55:06 AM" },
  { type: "Tag Added", body: "Emergency", at: "12/15/2026, 11:52:06 AM" },
  { type: "Assigned", at: "12/15/2026, 11:51:36 AM" },
];

function SectionHeading({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 text-[14px] font-semibold leading-5 text-[#111827]">
      {icon}
      {children}
    </div>
  );
}

/** The browser's audio control for a call recording: a 32px grey pill, 256px wide. */
function Recording() {
  return (
    <span className="mt-1.5 flex h-8 w-[256px] items-center gap-2.5 rounded-full bg-[#f1f3f4] px-3 text-[12px] tabular-nums text-[#5f6368]">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M6 3.5v17l14-8.5z" />
      </svg>
      <span>0:00 / 3:09</span>
      <span className="h-[3px] flex-1 rounded-full bg-[#d2d5d8]" />
      <MIcon name="speaker" size={15} />
      <MIcon name="dots" size={15} />
    </span>
  );
}

export function LeadDetailScreen() {
  return (
    <AppShell active="Leads" crumbs={["Leads", "Details"]}>
      <div className="relative h-full">
        <div className="absolute left-1/2 flex w-[768px] -translate-x-1/2 flex-col gap-6" style={{ top: -174 }}>
          {/* Details: the title and the project's own lead fields */}
          <AppCard>
            <div className="flex flex-col gap-3 p-5">
              <SectionHeading>Details</SectionHeading>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Title" className="col-span-2">
                  <TextBox>AC not cooling</TextBox>
                </Field>
                <Field label="Service type">
                  <SelectBox>AC repair</SelectBox>
                </Field>
                <Field label="Property type">
                  <SelectBox>Residential</SelectBox>
                </Field>
                <Field label="Equipment age (years)">
                  <TextBox>12</TextBox>
                </Field>
                <Field label="Preferred window">
                  <TextBox>Today, 2:00 to 4:00 pm</TextBox>
                </Field>
              </div>
            </div>
          </AppCard>

          {/* Email engagement */}
          <AppCard>
            <div className="flex flex-col gap-3 p-5">
              <SectionHeading icon={<ChannelIcon channel="email" size={14} />}>Email engagement</SectionHeading>
              <div className="rounded-[12px] border border-zinc-200 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 text-[14px] font-medium leading-5 text-[#111827]">Your diagnostic visit today, 2:00 to 4:00 pm</div>
                  <div className="shrink-0 whitespace-nowrap text-[12px] leading-4 text-[#6b7280]">12/15/2026, 12:09:06 PM</div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <AppBadge variant="secondary" className="font-normal">Delivered</AppBadge>
                  <AppBadge variant="secondary" className="font-normal">Opened · 2 opens</AppBadge>
                </div>
              </div>
            </div>
          </AppCard>

          {/* Activity: a note composer and the timeline */}
          <AppCard>
            <div className="flex flex-col gap-3 p-5">
              <SectionHeading>Activity</SectionHeading>
              <div className="flex flex-col gap-3">
                <div className="flex items-end gap-2">
                  <span className="flex h-[60px] flex-1 rounded-[8px] border border-zinc-200 bg-white px-3 py-2 text-[13px] text-zinc-400">Add a note…</span>
                  <span className="mock-btn-dark inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] opacity-50">
                    <Ph name="paper-plane-tilt" size={16} />
                  </span>
                </div>
                <ul className="flex flex-col gap-3.5">
                  {ENTRIES.map((a) => (
                    <li key={a.at} className="flex gap-3 text-[14px] leading-5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-300" />
                      <div className="min-w-0">
                        <div>
                          <span className="font-medium text-[#111827]">{a.type}</span>
                          {a.channel ? (
                            <span className="ml-2 inline-flex items-center gap-1 align-middle text-[12px] text-[#6b7280]">
                              <ChannelIcon channel={a.channel} size={12} />
                              {a.channel}
                              {a.direction ? ` · ${a.direction}` : ""}
                            </span>
                          ) : null}
                        </div>
                        {a.body ? <div className="text-zinc-700">{a.body}</div> : null}
                        {a.call ? <Recording /> : null}
                        <div className="mt-0.5 text-[12px] leading-4 text-[#6b7280]">{a.at}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </AppShell>
  );
}
