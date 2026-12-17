import type { ReactNode } from "react";

import { PhIcon } from "./engage-kit";

/* The public page of a published AI chat form (/f/<slug>): Brightwater's brand bar, a thin
   progress line, the conversation, reply chips, and the composer. Not inside the app shell. The
   visitor has told the assistant their name and address, and is now offered real booking slots. */

const ACCENT = "#1f3de0";
const TEXT = "#0f172a";
const ink = (pct: number) => `color-mix(in srgb, ${TEXT} ${pct}%, transparent)`;
const BUBBLE_RADIUS = 20;

function Bot({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-end gap-3 pr-12">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white" style={{ background: ACCENT }}>
        B
      </span>
      <div className="min-w-0">
        <div
          className="max-w-full px-4 py-2.5 text-[15px] leading-relaxed"
          style={{ background: ink(6), borderRadius: BUBBLE_RADIUS, borderBottomLeftRadius: 6 }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Visitor({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end pl-12">
      <div
        className="max-w-full px-4 py-2.5 text-[15px] leading-relaxed text-white"
        style={{ background: ACCENT, borderRadius: BUBBLE_RADIUS, borderBottomRightRadius: 6 }}
      >
        {children}
      </div>
    </div>
  );
}

const SLOTS = ["Today, 2:00 PM", "Today, 4:30 PM", "Tomorrow, 9:00 AM", "No appointment, just send"];

export function PublicFormScreen() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white" style={{ color: TEXT, fontFamily: "var(--font-sans), Inter, system-ui, sans-serif" }}>
      {/* Brand bar */}
      <div className="relative z-30 flex shrink-0 items-center justify-between gap-3 px-6 py-3" style={{ borderBottom: `1px solid ${ink(10)}` }}>
        <span className="truncate text-[15px] font-semibold" style={{ letterSpacing: "-0.01em" }}>
          Brightwater Home Services
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm" style={{ background: ACCENT }}>
          <PhIcon name="question" size={16} />
          Help
        </span>
      </div>

      {/* Progress */}
      <div className="h-0.5 w-full shrink-0" style={{ background: ink(6) }}>
        <div className="h-full" style={{ width: "57%", background: ACCENT }} />
      </div>

      {/* Conversation */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="mx-auto flex w-full max-w-[672px] flex-col px-6 py-6">
          <Bot>Hi! I&apos;m Brightwater&apos;s assistant. What can we help you with today?</Bot>

          <div className="mt-5">
            <Visitor>My AC stopped cooling and the house is at 84 degrees.</Visitor>
          </div>

          <div className="mt-5">
            <Bot>That sounds miserable, sorry about that. I&apos;ll start a quote and a technician will confirm a time. What&apos;s your name?</Bot>
          </div>

          <div className="mt-5">
            <Visitor>Daniela Reyes</Visitor>
          </div>

          <div className="mt-5">
            <Bot>Thanks, Daniela. What&apos;s the address for the visit?</Bot>
          </div>

          <div className="mt-5">
            <Visitor>418 Alder Lane, Austin</Visitor>
          </div>

          <div className="mt-5">
            <Bot>Got it. Is the unit running but blowing warm air, or not turning on at all?</Bot>
          </div>

          <div className="mt-5">
            <Visitor>It runs, but only blows warm air.</Visitor>
          </div>

          <div className="mt-5">
            <Bot>Thanks. Here are our next openings for a technician. Pick a time, or send it without an appointment and we&apos;ll call you to arrange one.</Bot>
          </div>

          {/* Reply chips: real booking slots, plus the way out */}
          <div className="mt-3 flex flex-wrap items-center gap-2 pl-[44px]">
            {SLOTS.map((s) => (
              <span
                key={s}
                className="inline-flex items-center rounded-full px-4 py-2 text-[14px] font-medium"
                style={{ border: `1px solid ${ink(18)}`, background: "#fff", color: TEXT }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="shrink-0 bg-white px-6 pb-4 pt-3" style={{ borderTop: `1px solid ${ink(9)}` }}>
        <div className="mx-auto flex w-full max-w-[672px] items-end gap-2 py-1.5 pl-4 pr-1.5" style={{ borderRadius: 26, border: `1px solid ${ink(16)}`, background: ink(3) }}>
          <span className="min-h-[24px] flex-1 self-center py-1.5 text-[15px] leading-6" style={{ color: ink(50) }}>
            Type a message…
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white opacity-30" style={{ background: ACCENT }}>
            <PhIcon name="arrow-up-bold" size={18} />
          </span>
        </div>
      </div>
    </div>
  );
}
