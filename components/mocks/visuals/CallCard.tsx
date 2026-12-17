import { ChannelIcon } from "@/components/channels/channel-icon";

import { MIcon } from "../icons";
import { Avatar } from "../kit";
import { C, P } from "./run-kit";
import { Tag, VCard } from "./vkit";

/* Voice: a flat call card (contact, number, running timer, three round controls) and, beside it, a tiny
   lead record with the two call buttons, so it reads as "you dial from the record". Made-up customer. */

const CONTROLS: { label: string; icon: "mute" | "keypad" | "end" }[] = [
  { label: "Mute", icon: "mute" },
  { label: "Keypad", icon: "keypad" },
  { label: "End", icon: "end" },
];

export function CallCard() {
  return (
    <div className="absolute inset-0">
      {/* the lead record: where the call starts */}
      <VCard style={{ left: 28, top: 178, width: 252, height: 204 }} radius={22}>
        <div className="absolute flex items-center gap-3" style={{ left: 18, top: 18, right: 18 }}>
          <Avatar name="Daniela Reyes" size={40} color={C.blue} />
          <div className="min-w-0">
            <div className="truncate text-[16px] font-semibold leading-[1.25] text-[#18181b]">Daniela Reyes</div>
            <div className="truncate text-[13.5px] leading-[1.3] text-[#71717a]">AC repair quote</div>
          </div>
        </div>
        <div className="absolute flex items-center rounded-[12px] px-3.5 text-[15px] font-medium text-[#18181b]" style={{ left: 18, right: 18, top: 74, height: 46, background: C.fill }}>
          +1 512 555 0142
        </div>
        <div className="absolute flex items-center gap-2" style={{ left: 18, top: 134 }}>
          <span className="mock-btn-dark inline-flex h-10 items-center gap-1.5 rounded-full pl-3.5 pr-4 text-[14.5px] font-medium">
            <MIcon name="phone" size={16} />
            Call
          </span>
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full pl-3 pr-3.5 text-[14.5px] font-medium text-[#18181b]" style={{ background: C.fill }}>
            <ChannelIcon channel="whatsapp" size={16} />
            WhatsApp
          </span>
        </div>
      </VCard>

      {/* from the record to the call */}
      <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0526d9]" style={{ left: 286, top: 266 }}>
        <MIcon d={P.arrowRight} size={16} weight={2} />
      </span>

      {/* the call */}
      <VCard style={{ left: 320, top: 64, width: 292, height: 432 }} radius={26}>
        <div className="absolute inset-x-0 flex justify-center" style={{ top: 24 }}>
          <Tag className="bg-[#f4f5f7] !text-[13px] text-[#52525b]">
            <ChannelIcon channel="voice" size={13} />
            Phone call
          </Tag>
        </div>
        <div className="absolute inset-x-0 flex justify-center" style={{ top: 68 }}>
          <Avatar name="Daniela Reyes" size={88} color={C.blue} />
        </div>
        <div className="absolute inset-x-0 text-center text-[20px] font-semibold leading-[1.2] text-[#18181b]" style={{ top: 172 }}>
          Daniela Reyes
        </div>
        <div className="absolute inset-x-0 text-center text-[14.5px] leading-[1.3] text-[#71717a]" style={{ top: 200 }}>
          +1 512 555 0142
        </div>
        <div className="absolute inset-x-0 text-center text-[40px] font-semibold leading-none text-[#18181b]" style={{ top: 242, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em" }}>
          02:14
        </div>

        {CONTROLS.map((c, i) => (
          <div key={c.label} className="absolute flex flex-col items-center" style={{ left: 22 + i * 92, top: 318, width: 64 }}>
            <span
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{ background: c.icon === "end" ? "#ef4444" : C.fill, color: c.icon === "end" ? "#ffffff" : C.ink }}
            >
              {c.icon === "mute" ? <MIcon d={P.micOff} size={24} weight={1.7} /> : null}
              {c.icon === "keypad" ? <MIcon d={P.keypad} size={24} weight={3.4} /> : null}
              {c.icon === "end" ? <MIcon name="phone" size={26} weight={1.8} style={{ transform: "rotate(135deg)" }} /> : null}
            </span>
            <span className="mt-2 text-[12.5px] leading-none text-[#71717a]">{c.label}</span>
          </div>
        ))}
      </VCard>
    </div>
  );
}
