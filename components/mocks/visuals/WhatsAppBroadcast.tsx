import { MIcon } from "../icons";
import { ChannelIcon } from "@/components/channels/channel-icon";
import { Avi, MessageBar } from "./phones-kit";
import { Phone, Tag, VCard } from "./vkit";

/* WhatsApp broadcast: one approved template message on a phone (header line, body, two quick-reply
   buttons) and the delivery numbers for the send. 240 sent, 232 delivered, 171 read. */

const SENT = 240;
const STATS = [
  { label: "Sent", n: 240, fill: "#a9c6f1" },
  { label: "Delivered", n: 232, fill: "#5b95e8" },
  { label: "Read", n: 171, fill: "#1d6bd8" },
] as const;

export function WhatsAppBroadcast() {
  return (
    <div className="absolute inset-0">
      <Phone style={{ left: 28, top: 30 }}>
        {/* header */}
        <div className="absolute inset-x-3 top-[40px] flex items-center gap-2.5">
          <Avi name="Brightwater Home" size={34} tone="blue" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-semibold text-[#18181b]">Brightwater Home</div>
            <div className="text-[12px] text-[#71717a]">Business account</div>
          </div>
          <ChannelIcon channel="whatsapp" size={19} />
        </div>

        {/* the template message */}
        <div className="absolute inset-x-3 top-[110px]">
          <div className="mb-3 text-center text-[12px] text-[#71717a]">Today</div>
          <div className="w-full rounded-[18px] rounded-bl-[6px] bg-white px-4 pb-3 pt-3.5">
            <div className="text-[14.5px] font-semibold leading-[1.3] text-[#18181b]">Your AC tune-up is due</div>
            <div className="mt-2 text-[13.5px] leading-[1.4] text-[#52525b]">Hi Daniela, it has been a year since your last visit. Want us to book a time this month?</div>
            <div className="mt-2 text-right text-[12px] text-[#71717a]">9:00 AM</div>
          </div>
          <div className="mt-1.5 flex flex-col gap-1.5">
            {["Book a time", "Not now"].map((label) => (
              <div key={label} className="flex h-[40px] items-center justify-center gap-2 rounded-[14px] bg-white text-[13.5px] font-semibold text-[#1d6bd8]">
                <MIcon name="reply" size={15} weight={1.8} />
                {label}
              </div>
            ))}
          </div>
        </div>

        <MessageBar />
      </Phone>

      {/* delivery numbers */}
      <VCard style={{ left: 306, top: 150, width: 306 }} radius={22}>
        <div className="px-5 pb-5 pt-[18px]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[15.5px] font-semibold text-[#18181b]">AC tune-up reminder</span>
            <Tag className="bg-[#e6effc] text-[#1d6bd8]">
              <MIcon name="check" size={12} weight={2.4} />
              Approved
            </Tag>
          </div>
          <div className="mt-5 flex flex-col gap-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[13.5px] text-[#71717a]">{s.label}</span>
                  <span className="text-[18px] font-semibold text-[#18181b]">{s.n}</span>
                </div>
                <div className="mt-2 h-[10px] rounded-full bg-[#e9edf2]">
                  <div className="h-full rounded-full" style={{ width: `${(s.n / SENT) * 100}%`, background: s.fill }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </VCard>
    </div>
  );
}
