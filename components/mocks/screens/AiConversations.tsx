import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { AppShell, Chip, PageHeader, PillTabs } from "../kit";
import { MIcon } from "../icons";

/* AI Conversations, on its Activity tab: every reply the assistant sent or held for review. */

const ROWS: { ch: ChannelKey; channel: string; status: string; at: string; body: string }[] = [
  { ch: "whatsapp", channel: "WhatsApp", status: "sent", at: "12/15/2026, 11:56:06 AM", body: "Thanks, that's helpful. We have a technician open between 2 and 4 pm today. The diagnostic visit is $79 and it's applied to any repair. Would that window work?" },
  { ch: "whatsapp", channel: "WhatsApp", status: "sent", at: "12/15/2026, 11:51:06 AM", body: "Hi Daniela, sorry to hear that. We can get a technician to you today. Is the unit running but blowing warm air, or not turning on at all?" },
  { ch: "email", channel: "Email", status: "pending review", at: "12/15/2026, 11:42:06 AM", body: "Hi Alan, thanks for sending the water test. At 18 grains of hardness we'd recommend a dual-tank softener with a sediment pre-filter. I can send a fixed-price quote today." },
  { ch: "instagram", channel: "Instagram DM", status: "sent", at: "12/15/2026, 10:59:06 AM", body: "Hi Lena! A standard faucet swap is usually $180 to $260 depending on the fixture, and most take under an hour. Want us to send a firm quote with your photo?" },
  { ch: "whatsapp", channel: "WhatsApp", status: "sent", at: "12/15/2026, 9:17:06 AM", body: "Here you go: two visits a year (spring cooling, fall heating), a 21-point inspection, no overtime fees, and you can cancel anytime. Shall I set up your first visit?" },
  { ch: "whatsapp", channel: "WhatsApp", status: "sent", at: "12/15/2026, 9:03:06 AM", body: "Yes! The Comfort Plan is $19/month and includes two tune-ups a year, priority scheduling, and 10% off repairs. Want me to send the full details?" },
  { ch: "instagram", channel: "Instagram DM", status: "sent", at: "12/14/2026, 4:47:06 PM", body: "Hi Jordan, yes, we do rough-ins and commercial jobs for general contractors. What's the project, and when do you need it done?" },
  { ch: "whatsapp", channel: "WhatsApp", status: "sent", at: "12/14/2026, 3:12:06 PM", body: "Your technician Marco is on the way and should arrive in about 20 minutes. You'll get a text when he's at the door." },
];

export function AiConversationsScreen() {
  return (
    <AppShell active="AI Conversations" title="AI Conversations">
      <div className="mx-auto h-full w-full max-w-[1360px] px-8 pt-7">
        <div className="flex items-start gap-3">
          <span className="mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-zinc-500">
            <MIcon name="arrow-left" size={20} />
          </span>
          <PageHeader
            className="min-w-0 flex-1"
            title="AI Conversations"
            description="Configure when AI responds, what it can do, and which replies need human approval."
          />
        </div>

        <PillTabs
          className="mt-6"
          full
          active={3}
          items={[
            { label: "AI Replies", icon: "faders" },
            { label: "WhatsApp", channel: "whatsapp" },
            { label: "Review", icon: "tray" },
            { label: "Activity", icon: "pulse" },
          ]}
        />

        <div className="mt-6 divide-y divide-zinc-100 overflow-hidden rounded-[12px] border border-zinc-200 bg-white">
          {ROWS.map((r) => (
            <div key={r.at} className="flex flex-col gap-2 px-5 py-[15px]">
              <div className="flex items-center gap-2 text-[12px] text-[#74746f]">
                <Chip>AI reply</Chip>
                <span className="flex items-center gap-1.5">
                  <ChannelIcon channel={r.ch} size={14} />
                  {r.channel}
                </span>
                <span className="font-medium text-[#111111]">{r.status}</span>
                <span className="ml-auto tabular-nums">{r.at}</span>
              </div>
              <div className="text-[14px] leading-[1.5] text-[#111111]">{r.body}</div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
