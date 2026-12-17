import { MIcon } from "../icons";
import { ChannelIcon } from "@/components/channels/channel-icon";
import { C, Tile } from "./run-kit";
import { VCard } from "./vkit";

/* Workflows: a short chain of four steps joined by thin connectors. The trigger is the blue one. */

const STEP_H = 76;
const GAP = 36;
const PAD_Y = 34;
const CARD_W = 500;
const STEP_X = 40;

type Step = { label: string; icon: "bolt" | "whatsapp" | "clock" | "email" };

const STEPS: Step[] = [
  { label: "When a lead is created", icon: "bolt" },
  { label: "Send a WhatsApp message", icon: "whatsapp" },
  { label: "Wait 1 day", icon: "clock" },
  { label: "No reply? Send an email", icon: "email" },
];

export function AutomationRecipe() {
  const top = (i: number) => PAD_Y + i * (STEP_H + GAP);
  const cardH = PAD_Y * 2 + STEPS.length * STEP_H + (STEPS.length - 1) * GAP;
  const mid = CARD_W / 2;

  return (
    <div className="absolute inset-0">
      <VCard style={{ left: (640 - CARD_W) / 2, top: (560 - cardH) / 2, width: CARD_W, height: cardH }} radius={26}>
        {/* connectors */}
        <svg width={CARD_W} height={cardH} viewBox={`0 0 ${CARD_W} ${cardH}`} className="absolute left-0 top-0" aria-hidden>
          <g stroke={C.line} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {STEPS.slice(0, -1).map((_, i) => {
              const y1 = top(i) + STEP_H + 8;
              const y2 = top(i + 1) - 7;
              return (
                <g key={i}>
                  <path d={`M${mid} ${y1}V${y2}`} />
                  <path d={`M${mid - 5.5} ${y2 - 6}L${mid} ${y2}L${mid + 5.5} ${y2 - 6}`} />
                </g>
              );
            })}
          </g>
        </svg>

        {STEPS.map((s, i) => {
          const trigger = i === 0;
          return (
            <div
              key={s.label}
              className="absolute flex items-center gap-4 rounded-[20px] pl-[15px] pr-5"
              style={{ left: STEP_X, right: STEP_X, top: top(i), height: STEP_H, background: trigger ? C.blue : C.fill }}
            >
              <Tile bg={trigger ? "rgba(255,255,255,0.2)" : "#ffffff"} size={46} radius={14}>
                {s.icon === "bolt" ? <MIcon name="bolt" size={23} className="text-white" weight={1.6} /> : null}
                {s.icon === "whatsapp" ? <ChannelIcon channel="whatsapp" size={26} /> : null}
                {s.icon === "clock" ? <MIcon name="clock" size={24} className="text-[#52525b]" weight={1.6} /> : null}
                {s.icon === "email" ? <ChannelIcon channel="email" size={24} /> : null}
              </Tile>
              <span className={`text-[18px] font-medium leading-[1.25] ${trigger ? "text-white" : "text-[#18181b]"}`}>{s.label}</span>
            </div>
          );
        })}
      </VCard>
    </div>
  );
}
