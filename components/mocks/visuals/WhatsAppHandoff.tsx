import { ChannelIcon } from "@/components/channels/channel-icon";
import { AiMark, Avi, Bubble, InboxRow, MessageBar } from "./phones-kit";
import { Phone, VCard } from "./vkit";

/* WhatsApp: a customer chats, the AI answers, and the same conversation sits in the SpeedIQ inbox
   assigned to a person. Chat, automate, then hand off. Names and times are made up. */

export function WhatsAppHandoff() {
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

        {/* thread */}
        <div className="absolute inset-x-3 top-[92px] flex flex-col gap-2">
          <Bubble out tone="tint">My AC stopped cooling. Can you come today?</Bubble>
          <div>
            <Bubble>Sorry, Daniela. Is it blowing warm air?</Bubble>
            <AiMark className="ml-1 mt-1" />
          </div>
          <Bubble out tone="tint">Yes, warm air</Bubble>
          <div>
            <Bubble>We have a technician open 2 to 4 pm today. Does that work?</Bubble>
            <AiMark className="ml-1 mt-1" />
          </div>
        </div>

        <MessageBar />
      </Phone>

      {/* the same conversation in the inbox, handed to a person */}
      <VCard style={{ left: 306, top: 190, width: 306 }} radius={22}>
        <div className="px-[18px] pb-4 pt-[18px]">
          <InboxRow name="Daniela Reyes" channel="whatsapp" time="2:19 PM" preview="We have a technician open 2 to 4 pm today." />
        </div>
        <div className="mx-3 mb-3 flex items-center gap-3 rounded-[14px] bg-[#f4f5f7] px-4 py-3.5">
          <Avi name="Maya Collins" size={36} tone="blue" />
          <div>
            <div className="text-[14.5px] font-semibold text-[#18181b]">Assigned to Maya</div>
            <div className="text-[12.5px] text-[#71717a]">Handed off by the AI</div>
          </div>
        </div>
      </VCard>
    </div>
  );
}
