import type { CSSProperties, ReactNode } from "react";
import { personPhoto } from "../people";

import { CHANNEL_LABEL, ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { MIcon } from "../icons";
import { Tag } from "./vkit";

/* Shared pieces of the phone illustrations (WhatsApp handoff, SMS reply, Instagram DM and the two
   broadcasts): a round avatar, a chat bubble, the message bar, a channel chip and one inbox row.
   Same flat rules as vkit.tsx: no shadows, no outlines, no gradients. */

/** An initials avatar: blue for the business, light grey for a customer. */
export function Avi({ name, size = 40, tone = "grey", badge }: { name: string; size?: number; tone?: "grey" | "blue"; badge?: ChannelKey }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const badgeSize = Math.round(size * 0.46);
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      {personPhoto(name) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={personPhoto(name)} alt="" width={size} height={size} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" />
      ) : (
        <span
        className={`flex h-full w-full items-center justify-center rounded-full font-semibold ${tone === "blue" ? "bg-[#1d6bd8] text-white" : "bg-[#e9edf2] text-[#52525b]"}`}
        style={{ fontSize: Math.max(12, Math.round(size * 0.37)) }}
      >
        {initials}
      </span>
      )}
      {badge ? (
        <span className="absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full bg-white" style={{ width: badgeSize, height: badgeSize }}>
          <ChannelIcon channel={badge} size={Math.round(badgeSize * 0.68)} />
        </span>
      ) : null}
    </span>
  );
}

type BubbleTone = "white" | "tint" | "blue";

const BUBBLE_TONE: Record<BubbleTone, string> = {
  white: "bg-white text-[#18181b]",
  tint: "bg-[#d6e5fa] text-[#18181b]",
  blue: "bg-[#1d6bd8] text-white",
};

/** A chat bubble. `out` sits on the right (what the customer sent), the rest on the left. */
export function Bubble({
  out = false,
  tone = "white",
  size = 13.5,
  children,
  className = "",
  style,
}: {
  out?: boolean;
  tone?: BubbleTone;
  size?: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`${out ? "ml-auto" : ""} w-fit max-w-[86%] px-3.5 py-2.5 leading-[1.38] ${BUBBLE_TONE[tone]} ${className}`}
      style={{
        fontSize: size,
        borderRadius: 18,
        ...(out ? { borderBottomRightRadius: 6 } : { borderBottomLeftRadius: 6 }),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** "AI" under a bubble the assistant sent. */
export function AiMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[12px] font-medium text-[#1d6bd8] ${className}`}>
      <MIcon name="sparkle" size={12} weight={1.9} />
      AI reply
    </span>
  );
}

/** The message bar at the foot of a phone screen. */
export function MessageBar({ placeholder = "Message" }: { placeholder?: string }) {
  return (
    <div className="absolute inset-x-3 bottom-3 flex h-[40px] items-center rounded-full bg-white pl-4 pr-1.5">
      <span className="flex-1 text-[13px] text-[#71717a]">{placeholder}</span>
      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1d6bd8] text-white">
        <MIcon d="M5 12h14M13 6l6 6-6 6" size={15} weight={2} />
      </span>
    </div>
  );
}

/** A small grey label with the channel's mark: "WhatsApp", "SMS", "Instagram". */
export function ChannelChip({ channel, className = "" }: { channel: ChannelKey; className?: string }) {
  return (
    <Tag className={`bg-[#f4f5f7] text-[#52525b] ${className}`}>
      <ChannelIcon channel={channel} size={13} />
      {CHANNEL_LABEL[channel]}
    </Tag>
  );
}

/** One conversation as the inbox lists it: avatar, name, time, last message and the channel chip. */
export function InboxRow({
  name,
  channel,
  time,
  preview,
  unread,
}: {
  name: string;
  channel: ChannelKey;
  time: string;
  preview: string;
  unread?: number;
}) {
  return (
    <div className="flex items-start gap-3.5">
      <Avi name={name} size={46} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[15.5px] font-semibold text-[#18181b]">{name}</span>
          <span className="shrink-0 text-[12px] text-[#71717a]">{time}</span>
        </div>
        <div className="mt-[3px] flex items-start gap-2">
          <span className="flex-1 text-[13.5px] leading-[1.4] text-[#52525b]">{preview}</span>
          {unread ? (
            <span className="mt-[2px] flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-full bg-[#0526d9] px-1 text-[12px] font-medium leading-none text-white">
              {unread}
            </span>
          ) : null}
        </div>
        <ChannelChip channel={channel} className="mt-2.5" />
      </div>
    </div>
  );
}
