import type { ReactNode } from "react";

import { ChannelIcon } from "@/components/channels/channel-icon";

import { AppShell, Btn, SearchField, SelectField } from "../kit";
import { MIcon } from "../icons";
import { GhostIcon, OIcon, PageTitle, Pill } from "./ops-kit";

/* Call history: every call on the project, phone and WhatsApp, in one list. Each row is a bordered
   card with the direction, who called, the number, how long it lasted and an outcome pill. One
   AI-handled call is open, showing its recording and the transcript, as the real page does. */

type Call = {
  name: string;
  number: string;
  dir: "in" | "out";
  dur: string;
  at: string;
  status: "completed" | "no_answer" | "busy" | "failed";
  wa?: boolean;
  ai?: boolean;
  open?: boolean;
};

const STATUS_LABEL = { completed: "Answered", no_answer: "No answer", busy: "Busy", failed: "Failed" } as const;

const CALLS: Call[] = [
  { name: "Marcus Bell", number: "+1 512 555 0177", dir: "in", dur: "4:12", at: "Dec 15, 2026, 11:52 AM", status: "completed" },
  { name: "Nora Hughes", number: "+1 512 555 0164", dir: "in", dur: "1:12", at: "Dec 15, 2026, 11:34 AM", status: "completed", ai: true, open: true },
  { name: "Wendy Cho", number: "+1 512 555 0134", dir: "in", dur: "—", at: "Dec 15, 2026, 9:50 AM", status: "no_answer" },
  { name: "Tom Whitaker", number: "+1 512 555 0188", dir: "out", dur: "5:57", at: "Dec 15, 2026, 8:36 AM", status: "completed", wa: true },
  { name: "Isabel Moreno", number: "+1 512 555 0173", dir: "out", dur: "2:06", at: "Dec 14, 2026, 4:12 PM", status: "completed" },
  { name: "Tom Whitaker", number: "+1 512 555 0188", dir: "in", dur: "2:05", at: "Dec 14, 2026, 2:23 PM", status: "completed", wa: true },
  { name: "Alan Rowe", number: "+1 512 555 0126", dir: "out", dur: "—", at: "Dec 14, 2026, 11:05 AM", status: "busy" },
  { name: "Beatrice Lang", number: "+1 512 555 0109", dir: "in", dur: "7:25", at: "Dec 14, 2026, 8:09 AM", status: "completed", wa: true },
  { name: "Lena Ortiz", number: "+1 512 555 0155", dir: "out", dur: "—", at: "Dec 13, 2026, 5:42 PM", status: "failed" },
  { name: "Wendy Cho", number: "+1 512 555 0134", dir: "in", dur: "3:56", at: "Dec 13, 2026, 10:03 AM", status: "completed" },
];

const TRANSCRIPT = [
  { t: "00:01", who: "AI", text: "Thanks for calling Brightwater Home Services. This is the virtual assistant. How can I help today?" },
  { t: "00:07", who: "Caller", text: "Hi, my kitchen sink is draining really slowly and now it's starting to back up." },
  { t: "00:15", who: "AI", text: "I'm sorry about that. Is it just the kitchen sink, or are other drains slow too?" },
  { t: "00:22", who: "Caller", text: "Just the kitchen sink." },
  { t: "00:28", who: "AI", text: "Thanks. We can send a plumber this afternoon. A drain cleaning is $240 flat. Would 3 to 5 pm work?" },
  { t: "00:41", who: "Caller", text: "Yes, that works." },
  { t: "00:46", who: "AI", text: "Done. You're booked for 3 to 5 pm today, and I'll text a confirmation to this number." },
];

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 rounded-[6px] bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-600">
      {children}
    </span>
  );
}

/** The browser's audio control, as it looks on the real page (a 36px grey pill). */
function AudioBar() {
  return (
    <div className="flex h-9 w-full items-center gap-3 rounded-full bg-[#f1f3f4] px-3.5 text-[12px] text-[#3c4043]">
      <MIcon name="play" size={14} className="text-[#3c4043]" />
      <span className="tabular-nums">0:00 / 1:12</span>
      <div className="relative h-1 flex-1 rounded-full bg-[#d5d7da]">
        <span className="absolute -top-[3px] left-0 h-2.5 w-2.5 rounded-full bg-[#5f6368]" />
      </div>
      <OIcon name="volume" size={16} className="text-[#3c4043]" />
      <MIcon name="dots" size={16} className="text-[#3c4043]" />
    </div>
  );
}

function CallRow({ c }: { c: Call }) {
  return (
    <div className="rounded-[12px] border border-zinc-200 bg-white p-3">
      <div className="flex items-center gap-3">
        <OIcon name={c.dir === "out" ? "phone-out" : "phone-in"} size={16} className="shrink-0 text-zinc-400" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-medium text-[#111111]">{c.name}</span>
            {c.wa ? (
              <Tag>
                <ChannelIcon channel="whatsapp" size={12} /> WhatsApp
              </Tag>
            ) : null}
            {c.ai ? (
              <Tag>
                <MIcon name="robot" size={12} /> AI
              </Tag>
            ) : null}
          </div>
          <div className="mt-0.5 flex items-center gap-x-2 text-xs text-[#74746f]">
            <span>{c.number}</span>
            <span>{c.dir === "out" ? "Outgoing" : "Incoming"}</span>
            <span>· {c.dur}</span>
            <span>· {c.at}</span>
          </div>
        </div>

        <Pill tone={c.status === "failed" ? "danger" : "neutral"}>{STATUS_LABEL[c.status]}</Pill>

        <div className="flex items-center gap-1">
          <GhostIcon>
            <ChannelIcon channel={c.wa ? "whatsapp" : "voice"} size={16} />
          </GhostIcon>
          <GhostIcon>
            <MIcon name="chats" size={16} />
          </GhostIcon>
          {c.open ? (
            <GhostIcon>
              <MIcon name="caret-down" size={16} className="rotate-180" />
            </GhostIcon>
          ) : null}
        </div>
      </div>

      {c.open ? (
        <div className="mt-3 space-y-3 border-t border-zinc-100 pt-3">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[#42423f]">
              <OIcon name="mic" size={14} /> Recording
            </div>
            <AudioBar />
          </div>
          <div>
            <div className="mb-1 text-xs font-medium text-[#42423f]">Transcript</div>
            <div className="space-y-1 rounded-[8px] bg-zinc-50 p-2.5">
              {TRANSCRIPT.map((l) => (
                <p key={l.t} className="text-xs leading-relaxed text-[#42423f]">
                  <span className="font-mono text-[#a3a3a3]">{l.t}</span> <span className="font-medium">{l.who}:</span> {l.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function CallHistoryScreen() {
  return (
    <AppShell active="Calls" title="Calls">
      <div className="mx-auto h-full w-full max-w-[1360px] px-8 pt-7">
        <PageTitle
          title="Call history"
          description="Every call on this project — phone and WhatsApp, inbound and outbound, whether or not the number became a conversation."
          actions={
            <Btn>
              <OIcon name="refresh" size={16} />
              Refresh
            </Btn>
          }
        />

        <div className="mt-6 flex items-center gap-2">
          <SelectField className="min-w-[144px] justify-between">All directions</SelectField>
          <SelectField className="min-w-[144px] justify-between">All channels</SelectField>
          <SelectField className="min-w-[144px] justify-between">All statuses</SelectField>
          <SearchField placeholder="Search name or number" className="ml-auto w-[256px]" />
        </div>

        <div className="mt-6 space-y-2">
          {CALLS.map((c) => (
            <CallRow key={c.at} c={c} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
