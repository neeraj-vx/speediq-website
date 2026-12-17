import { MIcon } from "../icons";
import { VCard } from "./vkit";

/* Live chat: the visitor's side. A quiet website drawn as grey blocks, with the chat widget open at the
   bottom right: the header, a question, the AI's answer and two suggestion buttons. */

export function ChatWidget() {
  return (
    <div className="absolute inset-0">
      {/* the website behind: grey blocks only */}
      <VCard className="overflow-hidden" style={{ left: 24, top: 36, width: 592, height: 488 }} radius={22}>
        {/* nav */}
        <span className="absolute h-[22px] w-[22px] rounded-[7px] bg-[#d3dae5]" style={{ left: 28, top: 26 }} />
        <span className="absolute h-[10px] w-[78px] rounded-full bg-[#e6eaf0]" style={{ left: 60, top: 32 }} />
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute h-[10px] w-[42px] rounded-full bg-[#e6eaf0]" style={{ right: 28 + i * 60, top: 32 }} />
        ))}

        {/* heading and a line of text */}
        <span className="absolute h-[26px] w-[206px] rounded-full bg-[#d9e0ea]" style={{ left: 28, top: 92 }} />
        <span className="absolute h-[26px] w-[148px] rounded-full bg-[#d9e0ea]" style={{ left: 28, top: 130 }} />
        <span className="absolute h-[10px] w-[196px] rounded-full bg-[#e6eaf0]" style={{ left: 28, top: 180 }} />
        <span className="absolute h-[10px] w-[156px] rounded-full bg-[#e6eaf0]" style={{ left: 28, top: 202 }} />
        <span className="absolute h-[36px] w-[104px] rounded-[12px] bg-[#d9e0ea]" style={{ left: 28, top: 236 }} />

        {/* three cards, partly hidden by the widget */}
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute h-[150px] w-[164px] rounded-[16px] bg-[#eef1f5]" style={{ left: 28 + i * 176, top: 308 }} />
        ))}
      </VCard>

      {/* the widget */}
      <div className="absolute flex flex-col overflow-hidden rounded-[22px] bg-[#f4f5f7]" style={{ left: 284, top: 108, width: 312, height: 396 }}>
        <div className="flex h-[76px] shrink-0 items-center gap-3 bg-[#0526d9] px-[18px]">
          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
            <MIcon name="chat" size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="whitespace-nowrap text-[14.5px] font-semibold leading-tight text-white">Brightwater Home Services</div>
            <div className="mt-[3px] text-[12.5px] leading-tight text-white/80">Typically replies instantly</div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-[14px] px-[16px] pt-[20px]">
          {/* the visitor */}
          <div className="max-w-[230px] self-end rounded-[16px] rounded-br-[5px] bg-[#0526d9] px-[14px] py-[10px] text-[14px] leading-[1.45] text-white">
            Can you come out today? Our water heater is leaking.
          </div>

          {/* the AI */}
          <div className="flex items-end gap-2">
            <span className="mb-[2px] flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#e3ebff] text-[#0526d9]">
              <MIcon name="sparkle" size={16} />
            </span>
            <div className="max-w-[232px] rounded-[16px] rounded-bl-[5px] bg-white px-[14px] py-[10px] text-[14px] leading-[1.45] text-[#18181b]">
              Yes, we have a technician free this afternoon. Want me to book a visit?
            </div>
          </div>

          {/* suggestions */}
          <div className="flex gap-2 pl-[36px]">
            <span className="flex h-[36px] items-center rounded-full bg-white px-[15px] text-[13.5px] font-medium text-[#0526d9]">Book a visit</span>
            <span className="flex h-[36px] items-center rounded-full bg-white px-[15px] text-[13.5px] font-medium text-[#0526d9]">Get a quote</span>
          </div>
        </div>

        {/* message box */}
        <div className="flex h-[62px] shrink-0 items-center gap-2 bg-white px-[14px]">
          <span className="flex h-[38px] flex-1 items-center rounded-full bg-[#f4f5f7] px-4 text-[13px] text-[#71717a]">Write a message</span>
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#0526d9] text-white">
            <MIcon name="send" size={16} />
          </span>
        </div>
      </div>
    </div>
  );
}
