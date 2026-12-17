import type { ReactNode } from "react";
import { personPhoto } from "@/components/mocks/people";

import { Icon } from "@/components/site/icons";

import { StageBox, type StageKind } from "./Stage";
import { patternAt } from "./StagePattern";
import { Card, LogoTile, Pill, Tick, Tile } from "./StepMocks";
import { Reveal } from "./motion";

/* "Add everyone. Keep control.": six cards, each with a small drawing of the
   control it describes, on the same soft blue stage as the rest of the page. */

const GREY = "text-[#79808f]";

function Switch({ on = true }: { on?: boolean }) {
  return (
    <span className={`relative inline-block h-[18px] w-[30px] flex-none rounded-full ${on ? "bg-accent" : "bg-[#d5dae3]"}`}>
      <i className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow-sm ${on ? "left-[14px]" : "left-[2px]"}`} />
    </span>
  );
}

function MaskedMock() {
  return (
    <Card className="w-full max-w-[270px] !p-3.5 text-[12px]">
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={personPhoto("Daniela Reyes")} alt="" width={32} height={32} loading="lazy" decoding="async" className="h-8 w-8 rounded-full bg-[#6366f1] object-cover" />
        <span className="flex flex-1 flex-col">
          <b className="font-medium">Daniela Reyes</b>
          <small className={`text-[11px] ${GREY}`}>Assigned to you</small>
        </span>
        <Pill tone="blue">Masked</Pill>
      </div>
      <div className="mt-3 flex flex-col gap-1.5 text-[11.5px]">
        <span className="flex justify-between rounded-md bg-mist-2 px-2.5 py-1.5"><span className={GREY}>Phone</span><span className="font-mono">+1 512 ••• ••42</span></span>
        <span className="flex justify-between rounded-md bg-mist-2 px-2.5 py-1.5"><span className={GREY}>Email</span><span className="font-mono">d•••••@example.com</span></span>
      </div>
    </Card>
  );
}

function ProjectsMock() {
  const projects: [string, string, boolean][] = [["B", "Brightwater Home Services", true], ["M", "Maple & Co", false], ["H", "Harbor Realty", false]];
  return (
    <div className="flex w-full max-w-[270px] flex-col gap-2 text-[12px]">
      {projects.map(([l, name, on], i) => (
        <span key={name} className={`a-in flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 ${on ? "bg-white" : "bg-white/55"}`} style={{ animationDelay: `${i * 0.15}s` }}>
          <Tile tone={on ? "blue" : "grey"}>
            <b className="text-[12px] font-medium">{l}</b>
          </Tile>
          <span className="flex min-w-0 flex-1 flex-col">
            <b className="truncate font-medium">{name}</b>
            <small className={`text-[11px] ${GREY}`}>Own channels, team, billing</small>
          </span>
          {on ? <Tick size={16} /> : null}
        </span>
      ))}
    </div>
  );
}

function WhatsAppMock() {
  return (
    <Card className="w-full max-w-[270px] !p-3.5 text-[12px]">
      <div className="flex items-center gap-2.5">
        <LogoTile id="whatsapp" />
        <span className="flex flex-1 flex-col">
          <b className="font-medium">Business Platform</b>
          <small className={`text-[11px] ${GREY}`}>Connected through Meta</small>
        </span>
        <Tick size={17} />
      </div>
      <div className="mt-3 rounded-md bg-mist-2 px-2.5 py-2 text-[11.5px]">
        <small className={`block text-[10.5px] ${GREY}`}>Approved template</small>
        Appointment reminder
      </div>
    </Card>
  );
}

function ConsentMock() {
  return (
    <Card className="w-full max-w-[270px] !p-3.5 text-[12px]">
      {["Opt-out keyword (STOP)", "Consent tracking", "Email authentication"].map((l, i) => (
        <div key={l} className={`flex items-center justify-between py-2 ${i ? "border-t border-[rgba(18,24,40,0.07)]" : "pt-0"} ${i === 2 ? "pb-0" : ""}`}>
          <span>{l}</span>
          <Switch />
        </div>
      ))}
    </Card>
  );
}

function SuperviseMock() {
  return (
    <Card className="w-full max-w-[270px] !p-3.5 text-[12px]">
      <small className={`text-[11px] ${GREY}`}>AI replies</small>
      <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg bg-mist-2 p-1 text-center text-[11.5px]">
        <span className="rounded-md py-1 text-[#79808f]">Auto-send</span>
        <span className="rounded-md bg-white py-1 font-medium shadow-sm">Review first</span>
      </div>
      <div className="mt-3 flex flex-col gap-1.5 text-[11.5px]">
        <span className="flex justify-between"><span className={GREY}>Office hours</span><b className="font-medium">9:00 to 18:00</b></span>
        <span className="flex justify-between"><span className={GREY}>Daily cap</span><b className="font-medium">200 replies</b></span>
      </div>
    </Card>
  );
}

function LanguageMock() {
  return (
    <Card className="w-full max-w-[270px] !p-3.5 text-[12px]">
      <div className="mb-3 inline-flex gap-1 rounded-lg bg-mist-2 p-1 text-[11.5px]">
        <span className="rounded-md bg-white px-2.5 py-1 font-medium shadow-sm">English</span>
        <span className="rounded-md px-2.5 py-1 text-[#79808f]">العربية</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="flex items-center gap-2 rounded-md bg-mist-2 px-2.5 py-2"><Icon name="inbox" className="h-[14px] w-[14px] text-accent" />Inbox</span>
        <span dir="rtl" className="flex items-center gap-2 rounded-md bg-mist-2 px-2.5 py-2"><Icon name="inbox" className="h-[14px] w-[14px] text-accent" />صندوق الوارد</span>
      </div>
    </Card>
  );
}

export interface ControlItem {
  title: string;
  body: string;
  tone: StageKind;
  stage: ReactNode;
}

export const CONTROL_ITEMS: ControlItem[] = [
  { title: "Masked agent role", tone: "blue", body: "Reps work leads while phone numbers and emails stay hidden, enforced at the database level.", stage: <MaskedMock /> },
  { title: "Projects as workspaces", tone: "light", body: "Separate brands or clients, each with its own channels, team, settings and billing.", stage: <ProjectsMock /> },
  { title: "The official WhatsApp Business Platform", tone: "dark", body: "Connect through Meta's embedded signup, with approved templates for the messages you start.", stage: <WhatsAppMock /> },
  { title: "Consent and opt-outs", tone: "photo-hands", body: "Opt-out controls, consent tracking and email authentication are built in. You stay responsible for the rules that apply to you.", stage: <ConsentMock /> },
  { title: "AI you can supervise", tone: "light", body: "Choose auto-send or review for replies, set office hours and daily caps, and see every action the assistant took.", stage: <SuperviseMock /> },
  { title: "English & Arabic", tone: "blue", body: "A full right-to-left interface for Arabic-speaking teams, switchable per user.", stage: <LanguageMock /> },
];

export function ControlGrid({ items }: { items: ControlItem[] }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.title} as="li" delay={(i % 3) * 90} className="flex">
          <div className="flex flex-1 flex-col">
            <StageBox kind={it.tone} pattern={patternAt(i + 1)} className="anim min-h-[256px] rounded-[14px] px-5 py-8">
              {it.stage}
            </StageBox>
            <div className="px-1 pt-5">
              <h3 className="text-[17px] font-medium text-ink">{it.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-body">{it.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
