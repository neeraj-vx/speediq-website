import { MIcon } from "../icons";
import { ChannelIcon } from "@/components/channels/channel-icon";
import { Avi, Bubble, ChannelChip, MessageBar } from "./phones-kit";
import { Phone, Tag, VCard } from "./vkit";

/* Instagram: a customer sends a DM with a photo and it becomes a lead in SpeedIQ. The thread and
   the lead are made-up demo data. */

export function InstagramDm() {
  return (
    <div className="absolute inset-0">
      <Phone style={{ left: 28, top: 30 }}>
        {/* header */}
        <div className="absolute inset-x-3 top-[40px] flex items-center gap-2.5">
          <Avi name="Brightwater Home" size={34} tone="blue" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-semibold text-[#18181b]">Brightwater Home</div>
            <div className="truncate text-[12px] text-[#71717a]">brightwater.home</div>
          </div>
          <ChannelIcon channel="instagram" size={19} />
        </div>

        {/* thread */}
        <div className="absolute inset-x-3 top-[96px] flex flex-col gap-2.5">
          <Bubble out tone="blue" style={{ borderRadius: 20 }}>Hi! Do you fix leaking sinks?</Bubble>
          <div className="flex items-end gap-2">
            <Avi name="Brightwater Home" size={28} tone="blue" />
            <Bubble className="max-w-[76%]" style={{ borderRadius: 20 }}>Hi Lena, yes we do. Send a photo and we will quote it.</Bubble>
          </div>
          <div className="ml-auto flex h-[104px] w-[132px] items-center justify-center rounded-[20px] bg-[#cfdaea] text-white">
            <MIcon d="M4 5.5h16v13H4zM4 16l4.5-4.5 4 4 3-3L20 17M15.5 9.5h.01" size={34} weight={1.6} />
          </div>
          <div className="text-right text-[12px] text-[#71717a]">Seen</div>
        </div>

        <MessageBar />
      </Phone>

      {/* the lead the DM created */}
      <VCard style={{ left: 306, top: 170, width: 306 }} radius={22}>
        <div className="p-[18px]">
          <Tag className="bg-[#1d6bd8] text-white">New lead</Tag>
          <div className="mt-4 flex items-center gap-3.5">
            <Avi name="Lena Ortiz" size={46} />
            <div>
              <div className="text-[16px] font-semibold text-[#18181b]">Lena Ortiz</div>
              <ChannelChip channel="instagram" className="mt-1.5" />
            </div>
          </div>
        </div>
        <div className="mx-3 mb-3 rounded-[14px] bg-[#f4f5f7] px-4 py-3">
          <div className="flex items-center justify-between py-1.5 text-[13.5px]">
            <span className="text-[#71717a]">Source</span>
            <span className="font-medium text-[#18181b]">Instagram DM</span>
          </div>
          <div className="flex items-center justify-between py-1.5 text-[13.5px]">
            <span className="text-[#71717a]">Interest</span>
            <span className="font-medium text-[#18181b]">Sink repair</span>
          </div>
        </div>
      </VCard>
    </div>
  );
}
