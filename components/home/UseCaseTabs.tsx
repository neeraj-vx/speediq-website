"use client";

import { useState, type KeyboardEvent } from "react";

import { Icon } from "@/components/site/icons";
import { TextLink } from "@/components/site/pills";

import type { ChannelId } from "./ChannelLogos";
import { StageBox, type StageKind } from "./Stage";
import { patternAt } from "./StagePattern";
import { LogoTile, Pill, Tick } from "./StepMocks";

/* The use-case tabs: pick an industry, see how it runs in SpeedIQ. The picture is
   a drawn conversation (demo data, in the style of the step mockups), not a
   screenshot, so each industry can show its own first message. */

export interface UseCaseItem {
  id: string;
  tab: string;
  title: string;
  body: string;
  tone: StageKind;
  plays: string[];
  chat: {
    workspace: string;
    channel: ChannelId;
    channelName: string;
    customer: string;
    reply: string;
    outcome: string;
  };
}

function ChatMock({ chat }: { chat: UseCaseItem["chat"] }) {
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-3 text-[13px] leading-[1.45] text-ink">
      <div className="flex w-full flex-col gap-4 rounded-[16px] bg-white p-5">
        <div className="flex items-center gap-3">
          <LogoTile id={chat.channel} />
          <span className="flex min-w-0 flex-1 flex-col">
            <b className="truncate text-[14px] font-medium">{chat.workspace}</b>
            <small className="truncate text-[12px] text-[#737a89]">{chat.channelName}</small>
          </span>
          <Pill tone="green">Open</Pill>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="a-in max-w-[88%] self-start rounded-[13px] rounded-bl-[4px] bg-mist-2 px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#2a2f3a]" style={{ animationDelay: "0.2s" }}>{chat.customer}</p>
          <span className="a-typing flex w-[56px] items-center justify-center gap-1 self-end rounded-[13px] rounded-br-[4px] bg-accent-soft py-3" aria-hidden>
            {[0, 1, 2].map((d) => (
              <i key={d} className="a-dot h-1.5 w-1.5 rounded-full bg-accent" style={{ animationDelay: `${d * 0.15}s` }} />
            ))}
          </span>
          <p className="a-in max-w-[90%] self-end rounded-[13px] rounded-br-[4px] bg-accent-soft px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#173a78]" style={{ animationDelay: "2.3s" }}>
            <span className="mb-0.5 block text-[11px] font-medium text-accent">AI assistant</span>
            {chat.reply}
          </p>
        </div>
      </div>
      <div className="a-in flex items-center gap-3 rounded-[14px] bg-white px-4 py-3" style={{ animationDelay: "3.1s" }}>
        <Tick size={20} />
        <span className="flex min-w-0 flex-col">
          <b className="text-[13px] font-medium">{chat.outcome}</b>
          <small className="text-[11.5px] text-[#737a89]">Done by SpeedIQ, logged on the contact</small>
        </span>
      </div>
    </div>
  );
}

export function UseCaseTabs({ items }: { items: UseCaseItem[] }) {
  const [active, setActive] = useState(0);
  const cur = items[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setActive(next);
    document.getElementById(`uc-tab-${items[next].id}`)?.focus();
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Use cases" className="mx-auto flex w-max gap-1 rounded-[14px] bg-[#eef0f3] p-1.5">
          {items.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.id}
                id={`uc-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`uc-panel-${t.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`h-11 shrink-0 rounded-[10px] px-5 text-[15px] font-medium outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  on ? "bg-white text-ink ring-1 ring-black/[0.06]" : "text-body hover:text-ink"
                }`}
              >
                {t.tab}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`uc-panel-${cur.id}`}
        role="tabpanel"
        aria-labelledby={`uc-tab-${cur.id}`}
        className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 lg:grid-cols-2"
      >
        <div className="flex flex-col rounded-[20px] bg-[#eef0f3] p-6 sm:p-10">
          <h3 className="font-display text-[28px] [font-weight:400] leading-[1.12] tracking-[-0.03em] text-ink sm:text-[36px]">{cur.title}</h3>
          <p className="mt-4 max-w-[32rem] text-[15.5px] leading-[1.7] text-body">{cur.body}</p>
          <ul className="mt-8 space-y-2.5">
            {cur.plays.map((p) => (
              <li key={p} className="flex items-center gap-3.5 rounded-[12px] bg-white px-4 py-3.5 text-[14.5px] leading-[1.45] text-ink">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-accent-soft text-accent">
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 lg:mt-auto lg:pt-10">
            <TextLink href="/use-cases">See every use case</TextLink>
          </div>
        </div>
        <StageBox key={cur.id} kind={cur.tone} pattern={patternAt(active)} className="min-h-[420px] rounded-[20px] px-5 py-10 sm:min-h-[520px] sm:px-8">
          <ChatMock chat={cur.chat} />
        </StageBox>
      </div>
    </div>
  );
}
