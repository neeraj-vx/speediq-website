import type { ReactNode } from "react";

import { ChannelIcon, GoogleIcon } from "@/components/channels/channel-icon";

import { Avatar } from "../kit";
import { MIcon } from "../icons";
import { Tag, VCard } from "./vkit";

/* Lead capture: a simple diagram. Four sources run into one "New lead" card, then an arrow to the
   pipeline stage the lead starts in. Drawn inside one white card so the thin lines read on every stage. */

const CARD_W = 608;
const CARD_H = 420;
const CHIP_X = 20;
const CHIP_W = 200;
const CHIP_H = 62;
const CHIP_TOPS = [47, 135, 223, 311];
const LEAD_X = 286;
const LEAD_W = 190;
const LEAD_H = 184;
const MID_Y = CARD_H / 2;
const STAGE_X = 516;
const LINE = "#bcc7d8";

function Source({ top, icon, label }: { top: number; icon: ReactNode; label: string }) {
  return (
    <div className="absolute flex items-center gap-[11px] rounded-[18px] bg-[#f4f5f7] pl-[13px]" style={{ left: CHIP_X, top, width: CHIP_W, height: CHIP_H }}>
      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-white">{icon}</span>
      <span className="whitespace-nowrap text-[15px] font-medium text-[#18181b]">{label}</span>
    </div>
  );
}

export function LeadSources() {
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 16, top: 70, width: CARD_W, height: CARD_H }} radius={24}>
        {/* connectors */}
        <svg width={CARD_W} height={CARD_H} viewBox={`0 0 ${CARD_W} ${CARD_H}`} className="absolute inset-0" aria-hidden>
          {CHIP_TOPS.map((t) => {
            const y = t + CHIP_H / 2;
            const x0 = CHIP_X + CHIP_W;
            return (
              <g key={t}>
                <path d={`M${x0} ${y} C${x0 + 36} ${y} ${LEAD_X - 36} ${MID_Y} ${LEAD_X} ${MID_Y}`} fill="none" stroke={LINE} strokeWidth="2" />
                <circle cx={x0} cy={y} r="4" fill={LINE} />
              </g>
            );
          })}
          <circle cx={LEAD_X} cy={MID_Y} r="4" fill={LINE} />
          {/* lead to stage */}
          <path
            d={`M${LEAD_X + LEAD_W + 8} ${MID_Y}H${STAGE_X - 10}M${STAGE_X - 17} ${MID_Y - 7}L${STAGE_X - 10} ${MID_Y}L${STAGE_X - 17} ${MID_Y + 7}`}
            fill="none"
            stroke="#0526d9"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <Source top={CHIP_TOPS[0]} label="Facebook lead ad" icon={<ChannelIcon channel="facebook" size={20} />} />
        <Source top={CHIP_TOPS[1]} label="Instagram" icon={<ChannelIcon channel="instagram" size={19} />} />
        <Source top={CHIP_TOPS[2]} label="Google Ads" icon={<GoogleIcon className="h-[19px] w-[19px]" />} />
        <Source top={CHIP_TOPS[3]} label="Web form" icon={<MIcon name="file-text" size={19} className="text-[#0526d9]" />} />

        {/* the lead */}
        <div className="absolute rounded-[22px] bg-[#eaf0ff] px-[18px] pt-[18px]" style={{ left: LEAD_X, top: MID_Y - LEAD_H / 2, width: LEAD_W, height: LEAD_H }}>
          <div className="text-[13px] font-medium text-[#52525b]">New lead</div>
          <div className="mt-[12px] flex items-center gap-3">
            <Avatar name="Alan Rowe" size={44} color="#1d6bd8" />
            <span className="text-[17px] font-semibold text-[#18181b]">Alan Rowe</span>
          </div>
          <Tag className="mt-[16px] bg-white text-[#0526d9]">
            <ChannelIcon channel="facebook" size={12} />
            Facebook lead ad
          </Tag>
          <div className="mt-[14px] text-[13px] text-[#52525b]">Assigned to Marcus Bell</div>
        </div>

        {/* the stage */}
        <div className="absolute w-[76px] text-center text-[12.5px] text-[#71717a]" style={{ left: STAGE_X, top: MID_Y - 50 }}>
          Stage
        </div>
        <span className="absolute flex h-[40px] w-[76px] items-center justify-center rounded-full bg-[#0526d9] text-[15px] font-medium text-white" style={{ left: STAGE_X, top: MID_Y - 20 }}>
          New
        </span>
      </VCard>
    </div>
  );
}
