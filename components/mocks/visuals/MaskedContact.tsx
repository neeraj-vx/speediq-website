import { MIcon } from "../icons";
import { Avatar } from "../kit";
import { C, P, Tile } from "./run-kit";
import { Tag, VCard } from "./vkit";

/* Team: the same contact as an owner sees it and as the masked agent role sees it. The product replaces
   the name, phone and email with a coded contact ID (CT-xxxxx) for an agent, so nothing partial is
   shown; the dots only stand in for the hidden values. */

const CARD_W = 292;
const CARD_H = 420;
const GAP = 24;
const LEFT = (640 - (CARD_W * 2 + GAP)) / 2;
const TOP = (560 - CARD_H) / 2;

function Row({ icon, children, hidden = false }: { icon: "phone" | "mail"; children: string; hidden?: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-[16px] px-4" style={{ height: 58, background: C.fill }}>
      <MIcon name={icon} size={20} className="shrink-0 text-[#71717a]" weight={1.6} />
      <span
        className={`min-w-0 truncate text-[16px] ${hidden ? "text-[#a1a1aa]" : "font-medium text-[#18181b]"}`}
        style={hidden ? { letterSpacing: "0.1em" } : undefined}
      >
        {children}
      </span>
    </div>
  );
}

export function MaskedContact() {
  return (
    <div className="absolute inset-0">
      {/* owner: sees everything */}
      <VCard style={{ left: LEFT, top: TOP, width: CARD_W, height: CARD_H }} radius={28}>
        <div className="absolute" style={{ left: 24, top: 24 }}>
          <Tag className="bg-[#e8f0fc] !text-[13.5px] text-[#1d6bd8]">Owner</Tag>
        </div>
        <div className="absolute inset-x-0 flex justify-center" style={{ top: 74 }}>
          <Avatar name="Daniela Reyes" size={76} color={C.blue} />
        </div>
        <div className="absolute inset-x-0 text-center text-[22px] font-semibold leading-[1.2] text-[#18181b]" style={{ top: 168 }}>
          Daniela Reyes
        </div>
        <div className="absolute inset-x-0 text-center text-[15px] leading-[1.3] text-[#71717a]" style={{ top: 199 }}>
          AC repair quote
        </div>
        <div className="absolute flex flex-col gap-3.5" style={{ left: 20, right: 20, top: 248 }}>
          <Row icon="phone">+1 512 555 0142</Row>
          <Row icon="mail">daniela@example.com</Row>
        </div>
      </VCard>

      {/* masked agent: a coded ID instead */}
      <VCard style={{ left: LEFT + CARD_W + GAP, top: TOP, width: CARD_W, height: CARD_H }} radius={28}>
        <div className="absolute" style={{ left: 24, top: 24 }}>
          <Tag className="!text-[13.5px] text-[#52525b]" style={{ background: C.fill2 }}>Agent</Tag>
        </div>
        <div className="absolute inset-x-0 flex justify-center" style={{ top: 74 }}>
          <Tile bg={C.fill2} size={76} radius={38}>
            <MIcon d={P.eyeOff} size={30} className="text-[#71717a]" weight={1.6} />
          </Tile>
        </div>
        <div className="absolute inset-x-0 text-center text-[22px] font-semibold leading-[1.2] text-[#18181b]" style={{ top: 168, letterSpacing: "0.03em" }}>
          CT-7K3M9
        </div>
        <div className="absolute inset-x-0 text-center text-[15px] leading-[1.3] text-[#71717a]" style={{ top: 199 }}>
          Details hidden
        </div>
        <div className="absolute flex flex-col gap-3.5" style={{ left: 20, right: 20, top: 248 }}>
          <Row icon="phone" hidden>
            ••• ••• ••••
          </Row>
          <Row icon="mail" hidden>
            ••••••@••••.•••
          </Row>
        </div>
      </VCard>
    </div>
  );
}
