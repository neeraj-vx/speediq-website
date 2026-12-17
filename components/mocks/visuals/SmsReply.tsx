import { ChannelIcon } from "@/components/channels/channel-icon";
import { Avi, Bubble, InboxRow, MessageBar } from "./phones-kit";
import { Phone, VCard } from "./vkit";

/* SMS: a plain text thread on the phone and the customer's reply arriving as a conversation in the
   SpeedIQ inbox, next to the same person's WhatsApp and email. Names and times are made up. */

export function SmsReply() {
  return (
    <div className="absolute inset-0">
      <Phone style={{ left: 28, top: 30 }}>
        {/* header: contact, centred, like a texting app */}
        <div className="absolute inset-x-0 top-[38px] flex flex-col items-center gap-1">
          <Avi name="Brightwater Home" size={34} tone="blue" />
          <div className="text-[12.5px] font-medium text-[#52525b]">Brightwater Home</div>
        </div>

        {/* thread */}
        <div className="absolute inset-x-3 bottom-[70px] top-[100px] flex flex-col justify-center gap-2.5">
          <div className="mb-1 text-center text-[12px] text-[#71717a]">Today 9:41 AM</div>
          <Bubble size={15}>Hi Marcus, your furnace tune-up is tomorrow, 9 to 11 am. Reply C to confirm.</Bubble>
          <Bubble out tone="blue" size={15}>Can we do Friday instead?</Bubble>
          <div className="text-right text-[12px] text-[#71717a]">Delivered</div>
        </div>

        <MessageBar placeholder="Text message" />
      </Phone>

      {/* the reply, as a conversation in the inbox */}
      <VCard style={{ left: 306, top: 200, width: 306 }} radius={22}>
        <div className="px-[18px] pb-4 pt-[18px]">
          <InboxRow name="Marcus Bell" channel="sms" time="9:42 AM" preview="Can we do Friday instead?" unread={1} />
        </div>
        <div className="mx-3 mb-3 flex items-center gap-3 rounded-[14px] bg-[#f4f5f7] px-4 py-3.5">
          <div className="flex shrink-0 -space-x-2">
            {(["whatsapp", "email", "sms"] as const).map((c) => (
              <span key={c} className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white">
                <ChannelIcon channel={c} size={16} />
              </span>
            ))}
          </div>
          <div className="text-[13.5px] leading-[1.35] text-[#52525b]">One thread with WhatsApp and email</div>
        </div>
      </VCard>
    </div>
  );
}
