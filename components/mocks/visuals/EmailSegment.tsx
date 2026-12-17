import { MIcon } from "../icons";
import { Tag, VCard } from "./vkit";

/* Email: the audience on top (a saved segment with its two filters and how many contacts match), the
   email that goes to it below. */

export function EmailSegment() {
  return (
    <div className="absolute inset-0">
      {/* audience */}
      <VCard style={{ left: 80, top: 40, width: 480, height: 208 }} radius={22}>
        <div className="absolute left-7 top-[28px]">
          <div className="text-[12.5px] text-[#71717a]">Audience</div>
          <div className="mt-[2px] text-[18px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.01em" }}>
            Maintenance plan customers
          </div>
        </div>
        <span className="absolute right-7 top-[28px] flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#eaf0ff] text-[#0526d9]">
          <MIcon name="filter" size={18} />
        </span>

        <div className="absolute left-7 flex gap-2" style={{ top: 84 }}>
          <Tag className="bg-[#f1f3f6] px-3 py-[5px] text-[13px] text-[#52525b]">Tag is customer</Tag>
          <Tag className="bg-[#f1f3f6] px-3 py-[5px] text-[13px] text-[#52525b]">Last service over 6 months</Tag>
        </div>

        <div className="absolute left-7 flex items-baseline gap-2" style={{ top: 130 }}>
          <span className="text-[56px] font-semibold leading-none text-[#18181b]" style={{ letterSpacing: "-0.04em" }}>
            214
          </span>
          <span className="text-[18px] text-[#71717a]">contacts</span>
        </div>
      </VCard>

      {/* sent to */}
      <span className="absolute z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#0526d9] text-white" style={{ left: 303, top: 242 }}>
        <MIcon d="M12 5v14M6.5 13.5 12 19l5.5-5.5" size={18} weight={2} />
      </span>

      {/* the email */}
      <VCard style={{ left: 80, top: 270, width: 480, height: 254 }} radius={22}>
        <div className="absolute left-7 right-7 top-[26px]">
          <div className="text-[12.5px] text-[#71717a]">Subject</div>
          <div className="mt-[2px] text-[18px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.01em" }}>
            Time for your spring tune-up
          </div>
        </div>
        <div className="absolute rounded-[16px] bg-[#f4f5f7]" style={{ left: 28, right: 28, top: 90, height: 144 }}>
          <span className="absolute h-[10px] w-[34%] rounded-full bg-[#dde2e9]" style={{ left: 22, top: 20 }} />
          <span className="absolute h-[10px] rounded-full bg-[#e5e9ef]" style={{ left: 22, right: 22, top: 42 }} />
          <span className="absolute h-[10px] w-[72%] rounded-full bg-[#e5e9ef]" style={{ left: 22, top: 64 }} />
          <span className="mock-btn-dark absolute flex h-[38px] items-center rounded-[10px] px-5 text-[13.5px] font-medium" style={{ left: 22, top: 88 }}>
            Book a tune-up
          </span>
        </div>
      </VCard>
    </div>
  );
}
