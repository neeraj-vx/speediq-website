import type { ReactNode } from "react";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { AppShell, Btn, PillTabs, Toggle } from "../kit";
import { MIcon, type MIconName } from "../icons";

/* The workflow builder: a step list drawn as a canvas of cards on a dotted grid. This one is
   "Speed to lead": a new lead gets a WhatsApp message, then the flow splits on a condition. */

const CX = 688; // the centre line of the canvas
const NODE_W = 300;

function Node({
  top,
  cx = CX,
  icon,
  channel,
  label,
  eyebrow,
  summary,
  footer,
  height,
}: {
  top: number;
  cx?: number;
  /** A line icon, or (for a step that sends on a channel) the channel's own icon. */
  icon?: MIconName;
  channel?: ChannelKey;
  label?: string;
  eyebrow?: string;
  summary: ReactNode;
  footer?: string;
  height: number;
}) {
  return (
    <div
      className="absolute overflow-hidden rounded-[12px] border border-zinc-200 bg-white"
      style={{ left: cx - NODE_W / 2, top, width: NODE_W, height }}
    >
      <div className="flex items-start gap-3 p-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-zinc-100 text-zinc-700">
          {channel ? <ChannelIcon channel={channel} size={20} /> : icon ? <MIcon name={icon} size={18} /> : null}
        </span>
        <div className="min-w-0 flex-1">
          {eyebrow ? <div className="text-[10px] font-semibold uppercase text-[#9a9a94]" style={{ letterSpacing: "0.04em" }}>{eyebrow}</div> : null}
          {label ? <div className="truncate text-[14px] font-semibold text-[#111111]">{label}</div> : null}
          <div className="mt-0.5 line-clamp-2 text-[12px] leading-[1.35] text-[#74746f]">{summary}</div>
        </div>
      </div>
      {footer ? (
        <div className="flex items-center border-t border-zinc-100 px-3.5 py-2">
          <span className="rounded-[6px] bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">{footer}</span>
        </div>
      ) : null}
    </div>
  );
}

function Handle({ x, y }: { x: number; y: number }) {
  return <span className="absolute h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ left: x - 3, top: y - 3 }} />;
}

export function WorkflowScreen() {
  const line = "#d4d4d8";
  return (
    <AppShell active="Workflows" crumbs={["Workflows", "Details"]}>
      <div className="flex h-full flex-col">
        {/* Builder bar */}
        <div className="flex h-[54px] shrink-0 items-center gap-3 border-b border-[#ececee] px-5">
          <MIcon name="arrow-left" size={18} className="text-zinc-500" />
          <span className="flex h-8 w-[168px] items-center rounded-[8px] border border-zinc-200 px-2.5 text-[13px] text-[#18181b]">Speed to lead</span>
          <MIcon name="info" size={16} className="text-zinc-400" />
          <PillTabs active={0} items={[{ label: "Build" }, { label: "Runs" }, { label: "Settings" }]} className="ml-1" />
          <div className="ml-auto flex items-center gap-3">
            <span className="text-[12.5px] text-[#71717a]">4 steps</span>
            <span className="flex items-center gap-2 text-[13px] text-[#71717a]">
              <Toggle on />
              On
            </span>
            <Btn icon="play">Test</Btn>
            <Btn variant="primary" className="opacity-50">Saved</Btn>
          </div>
        </div>

        {/* Canvas */}
        <div className="mock-dots relative min-h-0 flex-1 bg-[#fcfcfb]">
          <svg className="absolute inset-0" width="1376" height="890" fill="none" stroke={line} strokeWidth="1.5" aria-hidden>
            <path d={`M${CX} 138V198`} />
            <path d={`M${CX} 316V372`} />
            <path d={`M${CX} 432V472Q${CX} 480 ${CX - 8} 480H${CX - 192}Q${CX - 200} 480 ${CX - 200} 488V510`} />
            <path d={`M${CX} 472Q${CX} 480 ${CX + 8} 480H${CX + 192}Q${CX + 200} 480 ${CX + 200} 488V510`} />
            <path d={`M${CX - 200} 610V656Q${CX - 200} 664 ${CX - 192} 664H${CX - 8}Q${CX} 664 ${CX} 672V698`} />
            <path d={`M${CX + 200} 628V656Q${CX + 200} 664 ${CX + 192} 664H${CX + 8}Q${CX} 664 ${CX} 672`} />
          </svg>
          {[
            [CX, 138], [CX, 198], [CX, 316], [CX, 372], [CX, 432], [CX - 200, 510], [CX + 200, 510], [CX - 200, 610], [CX + 200, 628], [CX, 698],
          ].map(([x, y]) => (
            <Handle key={`${x}-${y}`} x={x} y={y} />
          ))}
          {[
            ["Yes", CX - 100],
            ["No", CX + 100],
          ].map(([t, x]) => (
            <span
              key={t}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-200 bg-white px-2 py-px text-[10.5px] font-medium text-zinc-600"
              style={{ left: Number(x), top: 480 }}
            >
              {t}
            </span>
          ))}

          <Node top={60} icon="bolt" eyebrow="When" label="Lead created" summary="A new lead enters this project." height={78} />
          <Node top={198} channel="whatsapp" label="Send WhatsApp" summary="Hi {{first_name}}, thanks for contacting Brightwater Home Services. We can have someone out today." footer="WhatsApp" height={118} />
          <Node top={372} icon="split" eyebrow="If / else" summary="Splits into a Yes and a No path." height={60} />
          <Node top={510} cx={CX - 200} icon="bell" label="Notify a teammate" summary="Alert the lead owner" footer="Automatic" height={100} />
          <Node top={510} cx={CX + 200} channel="email" label="Send email" summary="Subject: Your quote from Brightwater Home Services" footer="Email" height={118} />

          <span className="absolute -translate-x-1/2 rounded-[6px] bg-zinc-100 px-3 py-1 text-[11px] font-semibold uppercase text-zinc-400" style={{ left: CX, top: 704, letterSpacing: "0.04em" }}>
            End
          </span>

          {/* Zoom controls */}
          <div className="absolute bottom-4 left-4 flex flex-col overflow-hidden rounded-[8px] border border-zinc-200 bg-white text-zinc-600">
            <span className="flex h-8 w-8 items-center justify-center border-b border-zinc-100"><MIcon name="plus" size={16} /></span>
            <span className="flex h-8 w-8 items-center justify-center border-b border-zinc-100"><MIcon name="minus" size={16} /></span>
            <span className="flex h-8 w-8 items-center justify-center"><MIcon name="fit" size={15} /></span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
