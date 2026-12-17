import { MIcon } from "../icons";
import { Avatar } from "../kit";
import { C, P } from "./run-kit";
import { Tag, VCard } from "./vkit";

/* Lead routing: a new lead goes through a round-robin rule and lands with the next rep in turn. */

const CARD = { left: 24, top: 50, width: 592, height: 460 };
const CY = CARD.height / 2; // the middle line inside the card

const LEAD = { x: 24, w: 132, h: 132 };
const CHIP = { x: 180, w: 140, h: 52 };
const REPS_X = 360;
const REP_W = CARD.width - 24 - REPS_X; // 208
const REP_H = 100;
const REP_GAP = 20;

const REPS = [
  { name: "Maya", count: 9, color: "#1d6bd8", next: false },
  { name: "Raj", count: 8, color: "#0f4fb0", next: true },
  { name: "Sam", count: 8, color: "#52525b", next: false },
];

const repTop = (i: number) => CY - (REPS.length * REP_H + (REPS.length - 1) * REP_GAP) / 2 + i * (REP_H + REP_GAP);
const repMid = (i: number) => repTop(i) + REP_H / 2;

/** A thin elbow from the rule to a rep: along, round the corner, down or up, round the corner, along. */
function elbow(x0: number, x1: number, y1: number) {
  const dy = y1 - CY;
  if (Math.abs(dy) < 1) return `M${x0} ${CY}H${x1}`;
  const s = Math.sign(dy);
  const r = 12;
  const xm = Math.round((x0 + x1) / 2);
  return `M${x0} ${CY}H${xm - r}Q${xm} ${CY} ${xm} ${CY + s * r}V${y1 - s * r}Q${xm} ${y1} ${xm + r} ${y1}H${x1}`;
}

export function Routing() {
  const x0 = CHIP.x + CHIP.w + 4;
  const x1 = REPS_X - 4;
  const order = [...REPS.keys()].sort((a, b) => Number(REPS[a].next) - Number(REPS[b].next)); // the next rep is drawn last, on top

  return (
    <div className="absolute inset-0">
      <VCard style={CARD} radius={28}>
        {/* connectors: new lead to the rule, and the rule to each rep (the next one in blue) */}
        <svg width={CARD.width} height={CARD.height} viewBox={`0 0 ${CARD.width} ${CARD.height}`} className="absolute left-0 top-0" aria-hidden>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path d={`M${LEAD.x + LEAD.w + 4} ${CY}H${CHIP.x - 4}`} stroke={C.line} />
            {order.map((i) => (
              <path key={REPS[i].name} d={elbow(x0, x1, repMid(i))} stroke={REPS[i].next ? C.blue : C.line} strokeWidth={REPS[i].next ? 2.5 : 2} />
            ))}
          </g>
        </svg>

        {/* the new lead */}
        <div className="absolute flex flex-col justify-center rounded-[20px] px-3.5" style={{ left: LEAD.x, top: CY - LEAD.h / 2, width: LEAD.w, height: LEAD.h, background: C.fill }}>
          <div className="text-[13.5px] leading-none text-[#71717a]">New lead</div>
          <Avatar name="Daniela Reyes" size={40} color="#71717a" className="mt-3" />
          <div className="mt-2.5 truncate text-[15px] font-semibold leading-[1.2] text-[#18181b]">Daniela Reyes</div>
        </div>

        {/* the rule */}
        <span
          className="absolute inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-medium text-white"
          style={{ left: CHIP.x, top: CY - CHIP.h / 2, width: CHIP.w, height: CHIP.h, background: C.blue }}
        >
          <MIcon d={P.repeat} size={17} weight={1.8} />
          Round robin
        </span>

        {/* the reps */}
        {REPS.map((r, i) => (
          <div
            key={r.name}
            className="absolute flex items-center gap-3.5 rounded-[20px] px-[18px]"
            style={{ left: REPS_X, top: repTop(i), width: REP_W, height: REP_H, background: r.next ? C.tint : C.fill }}
          >
            <Avatar name={r.name} size={50} color={r.color} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[19px] font-semibold leading-[1.2] text-[#18181b]">{r.name}</span>
                {r.next ? <Tag className="bg-[#1d6bd8] !px-2.5 !py-[2px] !text-[12.5px] text-white">Next</Tag> : null}
              </div>
              <div className="mt-1 text-[14.5px] leading-[1.2] text-[#71717a]">{r.count} leads</div>
            </div>
          </div>
        ))}
      </VCard>
    </div>
  );
}
