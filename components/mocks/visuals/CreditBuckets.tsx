import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { MIcon, type MIconName } from "../icons";
import { VCard } from "./vkit";

/* Credits: Email, SMS, Voice and AI each have their own bucket (drawn as plain bars, fill levels are
   only for show), and WhatsApp, Instagram and Facebook sit apart in their own panel with no bar:
   SpeedIQ uses no credits for them. */

const BUCKETS: { channel?: ChannelKey; icon?: MIconName; label: string; fill: number }[] = [
  { channel: "email", label: "Email", fill: 72 },
  { channel: "sms", label: "SMS", fill: 46 },
  { channel: "voice", label: "Voice", fill: 30 },
  { icon: "sparkle", label: "AI", fill: 60 },
];

export function CreditBuckets() {
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 60, top: 64, width: 520, height: 432 }} radius={24}>
        <div className="absolute left-7 right-7 top-[28px] flex items-baseline justify-between">
          <span className="text-[18px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.01em" }}>
            Credit buckets
          </span>
          <span className="text-[13px] text-[#71717a]">One per channel</span>
        </div>

        <div className="absolute left-7 right-7 flex flex-col gap-[18px]" style={{ top: 82 }}>
          {BUCKETS.map((b) => (
            <div key={b.label} className="flex items-center gap-3">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[#0526d9]">
                {b.channel ? <ChannelIcon channel={b.channel} size={19} /> : b.icon ? <MIcon name={b.icon} size={19} /> : null}
              </span>
              <span className="w-[56px] shrink-0 text-[15.5px] font-medium text-[#18181b]">{b.label}</span>
              <div className="relative h-[14px] flex-1 rounded-full bg-[#eef1f5]">
                <div className="absolute inset-y-0 left-0 rounded-full bg-[#0526d9]" style={{ width: `${b.fill}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* no credits */}
        <div className="absolute flex items-center gap-[18px] rounded-[20px] bg-[#f4f5f7] px-5" style={{ left: 28, right: 28, bottom: 28, height: 100 }}>
          <div className="flex shrink-0 gap-2">
            {(["whatsapp", "instagram", "facebook"] as const).map((id) => (
              <span key={id} className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white">
                <ChannelIcon channel={id} size={21} />
              </span>
            ))}
          </div>
          <div className="min-w-0">
            <div className="whitespace-nowrap text-[14.5px] font-semibold text-[#18181b]">WhatsApp, Instagram, Facebook</div>
            <span className="mt-[8px] inline-flex items-center gap-1.5 rounded-full bg-[#0526d9] px-3 py-[4px] text-[12.5px] font-medium text-white">
              <MIcon name="check" size={13} weight={2.6} />
              No credits used
            </span>
          </div>
        </div>
      </VCard>
    </div>
  );
}
