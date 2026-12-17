import { CHANNEL_LABEL, ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { AppShell, Avatar, Btn, SearchField } from "../kit";
import { MIcon } from "../icons";

/* The unified inbox: filters and channels, the conversation list, one thread with the
   composer, and the contact panel. Contacts and messages are made-up demo data. */

const FILTERS = [
  { label: "All", icon: "tray", count: "18", on: true },
  { label: "Unread", icon: "circle-dot" },
  { label: "Starred", icon: "star", count: "2" },
  { label: "Archived", icon: "archive", count: "2" },
] as const;

const CHANNELS: { id: ChannelKey; count?: string }[] = [
  { id: "whatsapp", count: "4" },
  { id: "email", count: "3" },
  { id: "sms", count: "1" },
  { id: "voice", count: "10" },
  { id: "instagram", count: "3" },
  { id: "facebook", count: "1" },
  { id: "webchat", count: "2" },
];

const ROWS: { name: string; ch: ChannelKey; time: string; preview: string; unread?: number; on?: boolean }[] = [
  { name: "Daniela Reyes", ch: "whatsapp", time: "2:18 PM", preview: "2 to 4 works. The address is 4418 Oakmont Dr" },
  { name: "Marcus Bell", ch: "whatsapp", time: "1:53 PM", preview: "Standard tank is fine. Whatever's cheapest", unread: 1 },
  { name: "Nora Hughes", ch: "webchat", time: "12:08 PM", preview: "Is anyone free to look at a slow drain today?", unread: 1 },
  { name: "Alan Rowe", ch: "email", time: "11:32 AM", preview: "Attached the water test from the lab", on: true },
  { name: "Lena Ortiz", ch: "instagram", time: "11:15 AM", preview: "Yes please, here's a pic of the sink", unread: 1 },
  { name: "Priya Nair", ch: "whatsapp", time: "9:17 AM", preview: "You: voice call · completed · 419s" },
  { name: "Carlos Mendez", ch: "webchat", time: "8:50 AM", preview: "Can you do a camera inspection on Friday?" },
  { name: "Jordan Park", ch: "instagram", time: "7:03 AM", preview: "Do you work with general contractors?", unread: 1 },
  { name: "Wendy Cho", ch: "voice", time: "Oct 13", preview: "voice call · no answer · 0s" },
  { name: "Tom Whitaker", ch: "whatsapp", time: "Oct 13", preview: "You: voice call · completed · 357s" },
  { name: "Sofia Marin", ch: "instagram", time: "Oct 13", preview: "You: It is! It runs through the end of the month" },
  { name: "Hannah Kim", ch: "email", time: "Oct 12", preview: "Annual service for six units, can you quote?" },
  { name: "Isabel Moreno", ch: "voice", time: "Oct 12", preview: "You: voice call · completed · 126s" },
];

function Message({ out, text, time, ai, ch = "whatsapp", file }: { out?: boolean; text: string; time: string; ai?: boolean; ch?: ChannelKey; file?: string }) {
  return (
    <div className={`flex ${out ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-[14px] px-4 py-3 ${out ? "bg-[#ececef]" : "border border-[#ececee] bg-white"}`}
      >
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.05em" }}>
          <ChannelIcon channel={ch} size={13} />
          {CHANNEL_LABEL[ch]}
        </div>
        <div className="mt-1.5 text-[14.5px] leading-[1.5] text-[#18181b]">{text}</div>
        {file ? (
          <div className="mt-2.5 inline-flex items-center gap-2 rounded-[10px] border border-[#ececee] bg-zinc-50 px-3 py-2 text-[13px] font-medium text-[#18181b]">
            <MIcon name="paperclip" size={15} className="text-[#71717a]" />
            {file}
          </div>
        ) : null}
        <div className="mt-2 flex items-center justify-between gap-6 text-[12px] text-[#71717a]">
          <span className="flex items-center gap-1.5">
            <MIcon name="reply" size={13} />
            Reply
          </span>
          <span className="flex items-center gap-2">
            {ai ? (
              <span className="flex items-center gap-1 rounded-full bg-[#ede9fe] px-1.5 py-px text-[11px] font-medium text-[#6d28d9]">
                <MIcon name="sparkle" size={11} />
                AI
              </span>
            ) : null}
            {time}
            {out ? <MIcon name="check-double" size={14} className="text-[#3b82f6]" /> : null}
          </span>
        </div>
      </div>
    </div>
  );
}

export function InboxScreen() {
  return (
    <AppShell active="Inbox" title="Inbox">
      <div className="flex h-full">
        {/* Filters and channels */}
        <div className="w-[176px] shrink-0 border-r border-[#ececee] px-3 pt-5">
          <div className="px-2 text-[15px] font-semibold text-[#18181b]">Inbox</div>
          <div className="mt-3 flex flex-col gap-0.5">
            {FILTERS.map((f) => (
              <div
                key={f.label}
                className={`flex h-8 items-center gap-2.5 rounded-[8px] px-2 text-[13px] ${"on" in f && f.on ? "bg-zinc-100 font-medium text-[#18181b]" : "text-[#52525b]"}`}
              >
                <MIcon name={f.icon} size={16} className="text-[#71717a]" />
                <span className="flex-1">{f.label}</span>
                {"count" in f ? <span className="text-[12px] text-[#71717a]">{f.count}</span> : null}
              </div>
            ))}
          </div>
          <div className="mt-5 px-2 text-[11px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.06em" }}>
            Channels
          </div>
          <div className="mt-2 flex flex-col gap-0.5">
            <div className="flex h-8 items-center gap-2.5 rounded-[8px] bg-zinc-100 px-2 text-[13px] font-medium text-[#18181b]">
              <MIcon name="filter" size={16} className="text-[#71717a]" />
              All channels
            </div>
            {CHANNELS.map((c) => (
              <div key={c.id} className="flex h-8 items-center gap-2.5 rounded-[8px] px-2 text-[13px] text-[#52525b]">
                <ChannelIcon channel={c.id} size={16} />
                <span className="flex-1">{CHANNEL_LABEL[c.id]}</span>
                {c.count ? <span className="text-[12px] text-[#71717a]">{c.count}</span> : null}
              </div>
            ))}
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex w-[284px] shrink-0 flex-col border-r border-[#ececee]">
          <div className="px-4 pt-5">
            <div className="text-[15px] font-semibold text-[#18181b]">All</div>
            <div className="mt-0.5 text-[12px] text-[#71717a]">18 of 18 contacts</div>
            <SearchField placeholder="Search name, email or phone" className="mt-3 h-9 border-transparent bg-zinc-100 shadow-none" />
            <div className="mt-3 flex items-center gap-4 border-b border-[#ececee] text-[13px] font-medium">
              <span className="relative pb-2.5 text-[#18181b]">
                All
                <span className="absolute inset-x-0 bottom-[-1px] h-0.5 bg-[#18181b]" />
              </span>
              <span className="pb-2.5 text-[#71717a]">Mine</span>
              <span className="pb-2.5 text-[#71717a]">Unassigned</span>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            {ROWS.map((r) => (
              <div key={r.name} className={`flex h-[62px] items-center gap-3 px-4 ${r.on ? "bg-zinc-100" : ""}`}>
                <Avatar name={r.name} size={38} badge={r.ch} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[14px] font-medium text-[#18181b]">{r.name}</span>
                    <span className="shrink-0 text-[11.5px] text-[#a1a1aa]">{r.time}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="flex-1 truncate text-[12.5px] text-[#71717a]">{r.preview}</span>
                    {r.unread ? (
                      <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#0526d9] px-1 text-[10.5px] font-medium text-white">{r.unread}</span>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Thread */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-16 shrink-0 items-center gap-3 border-b border-[#ececee] px-5">
            <Avatar name="Alan Rowe" size={36} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[15px] font-semibold text-[#18181b]">Alan Rowe</div>
              <div className="truncate text-[12px] text-[#71717a]">alan.rowe@example.com</div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Btn icon="phone">Call</Btn>
              <Btn variant="ghost" icon="panel-right" className="bg-zinc-100 text-[#18181b]">Details</Btn>
              <MIcon name="dots" size={16} className="text-[#71717a]" />
            </div>
          </div>
          <div className="flex h-9 shrink-0 items-center gap-4 border-b border-[#ececee] px-5 text-[12.5px] text-[#52525b]">
            <span className="text-[11px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.06em" }}>Show</span>
            {(["email", "voice"] as const).map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span className="flex h-[15px] w-[15px] items-center justify-center rounded-[4px] bg-[#0526d9] text-white">
                  <MIcon name="check" size={11} weight={2.4} />
                </span>
                <ChannelIcon channel={c} size={14} />
                {CHANNEL_LABEL[c]}
              </span>
            ))}
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden bg-[#f7f7f8] px-5 py-4">
            <Message ch="email" text="Hi, our well water is leaving scale on everything. Do you install water softeners, and roughly what would it cost?" time="10:58 AM" />
            <Message ch="email" out ai text="Hi Alan, yes we do. If you can send a recent water test, we can recommend the right system and give you a fixed price." time="11:02 AM" />
            <Message ch="email" text="Attached the water test from the lab" file="water-test-report.pdf" time="11:32 AM" />
          </div>
          <div className="shrink-0 border-t border-[#ececee] px-5 pb-4 pt-3">
            <div className="flex items-center gap-2 text-[13px] text-[#71717a]">
              Send via
              <span className="flex h-7 items-center gap-1.5 rounded-full border border-[#ececee] px-3"><ChannelIcon channel="whatsapp" size={14} /> WhatsApp</span>
              <span className="flex h-7 items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 font-medium text-[#18181b]">
                <ChannelIcon channel="email" size={14} /> Email
              </span>
              <span className="flex h-7 items-center gap-1.5 rounded-full border border-[#ececee] px-3"><ChannelIcon channel="sms" size={14} /> SMS</span>
            </div>
            <div className="mt-2.5 h-[68px] rounded-[12px] border border-zinc-200 bg-white px-3.5 py-3 text-[14px] text-[#a1a1aa]">Message via Email</div>
            <div className="mt-2.5 flex items-center gap-5 text-[13px] text-[#52525b]">
              <span className="flex items-center gap-1.5"><MIcon name="note" size={16} />Note</span>
              <span className="flex items-center gap-1.5"><MIcon name="paperclip" size={16} />Attach</span>
              <span className="flex items-center gap-1.5"><MIcon name="layout" size={16} />Templates</span>
              <span className="flex items-center gap-1.5"><MIcon name="sparkle" size={16} />AI draft</span>
              <Btn variant="dark" icon="send" className="ml-auto h-9 px-5 opacity-90">Send</Btn>
            </div>
          </div>
        </div>

        {/* Contact panel: open, with the full profile */}
        <div className="w-[336px] shrink-0 border-l border-[#ececee] px-6 pt-8">
          <div className="flex flex-col items-center">
            <Avatar name="Alan Rowe" size={104} />
            <div className="mt-4 text-[20px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.01em" }}>Alan Rowe</div>
            <div className="mt-0.5 text-[13.5px] text-[#71717a]">alan.rowe@example.com</div>
          </div>

          <div className="mt-6 overflow-hidden rounded-[14px] border border-[#ececee]">
            {[
              ["Contact ID", "CT-WQ7MH", true],
              ["Email", "alan.rowe@example.com", false],
              ["Phone", "+15125550126", false],
            ].map(([k, v, mono]) => (
              <div key={String(k)} className="flex items-center justify-between gap-4 border-b border-[#ececee] px-4 py-[13px]">
                <span className="text-[11.5px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.05em" }}>{k}</span>
                <span className={`truncate text-[14px] font-medium text-[#18181b] ${mono ? "font-mono" : ""}`}>{v}</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-4 py-[13px]">
              <span className="text-[11.5px] font-medium uppercase text-[#71717a]" style={{ letterSpacing: "0.05em" }}>Channels</span>
              <span className="flex items-center gap-2.5"><ChannelIcon channel="email" size={18} /><ChannelIcon channel="voice" size={18} /></span>
            </div>
          </div>

          <div className="mt-4 rounded-[14px] border border-[#ececee] p-4">
            <div className="flex items-center justify-between text-[15px] font-semibold text-[#18181b]">
              Subscriptions (0)
              <MIcon name="caret-down" size={15} className="text-zinc-500" />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
