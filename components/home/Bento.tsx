import type { ReactNode } from "react";
import { ChannelIcon } from "@/components/channels/channel-icon";
import { personPhoto } from "@/components/mocks/people";

import { Icon } from "@/components/site/icons";

import { StageBox, type StageKind } from "./Stage";
import { patternAt } from "./StagePattern";
import { Card, LogoTile, Pill, Tick, Tile } from "./StepMocks";
import { Reveal } from "./motion";

/* "Everything around the conversation": a bento of eight small live mockups on the
   same soft blue stage the rest of the page uses. Demo data only. The bars, the
   progress bar and the round-robin ring loop quietly once the card is on screen. */

const GREY = "text-[#79808f]";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex flex-col gap-1">
      <small className={`text-[10.5px] ${GREY}`}>{label}</small>
      <span className="rounded-md bg-mist-2 px-2.5 py-1.5 text-[11.5px] text-ink">{value}</span>
    </span>
  );
}

function FormMock() {
  return (
    <div className="flex w-full max-w-[430px] items-center gap-3 text-[12px]">
      <div className={`flex flex-1 flex-col gap-2.5 rounded-[12px] bg-white p-3.5`}>
        <b className="text-[12.5px] font-medium">Request a quote</b>
        <Field label="Name" value="Daniela Reyes" />
        <Field label="What do you need?" value="AC not cooling" />
        <span className="inline-flex h-8 items-center justify-center rounded-lg bg-ink text-[12px] font-medium text-white">Send</span>
      </div>
      <div className="hidden w-[150px] flex-col gap-2 sm:flex">
        <span className="a-in self-start rounded-[10px] rounded-bl-[3px] bg-white px-2.5 py-1.5 text-[11px] leading-[1.4]" style={{ animationDelay: "0.3s" }}>
          What&apos;s your postcode?
        </span>
        <span className="a-in self-end rounded-[10px] rounded-br-[3px] bg-accent-soft px-2.5 py-1.5 text-[11px] text-[#173a78]" style={{ animationDelay: "1s" }}>
          78704
        </span>
        <span className="self-start">
          <Pill tone="blue">AI chat form</Pill>
        </span>
      </div>
    </div>
  );
}

function BookingMock() {
  const days: [string, string][] = [["Mon", "12"], ["Tue", "13"], ["Wed", "14"], ["Thu", "15"]];
  const slots = ["9:00", "10:30", "13:00", "15:30"];
  return (
    <Card className="w-full max-w-[300px] !p-3.5 text-[12px]">
      <div className="mb-2.5 flex items-center justify-between">
        <b className="font-medium">Book a visit</b>
        <small className={`text-[11px] ${GREY}`}>June</small>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {days.map(([d, n]) => (
          <span key={d} className={`flex flex-col items-center rounded-lg py-1.5 ${n === "14" ? "bg-ink text-white" : "bg-mist-2 text-[#4b5262]"}`}>
            <small className={`text-[10px] ${n === "14" ? "text-white/70" : GREY}`}>{d}</small>
            <b className="text-[12.5px] font-medium">{n}</b>
          </span>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {slots.map((s) => (
          <span key={s} className={`rounded-md py-1.5 text-center text-[11px] ${s === "10:30" ? "bg-accent-soft font-medium text-accent-ink" : "bg-mist-2 text-[#4b5262]"}`}>
            {s}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Tick size={16} />
        <small className="text-[11.5px] text-[#4b5262]">Confirmed, reminder set</small>
      </div>
    </Card>
  );
}

function ProspectMock() {
  const rows = [["Acme Plumbing", "Not in your contacts"], ["Riverside Plumbing Co.", "Not in your contacts"], ["Blue Pipe Services", "Already a contact"]];
  return (
    <Card className="w-full max-w-[290px] !p-3.5 text-[12px]">
      <div className="mb-3 flex items-center justify-between">
        <b className="font-medium">Plumbers · Austin</b>
        <Pill tone="blue">Map scan</Pill>
      </div>
      <div className="flex flex-col gap-2.5">
        {rows.map(([name, sub], i) => (
          <div key={name} className="a-in flex items-center gap-2.5" style={{ animationDelay: `${0.2 + i * 0.18}s` }}>
            <Tile>
              <Icon name="map" className="h-[14px] w-[14px]" />
            </Tile>
            <span className="flex min-w-0 flex-1 flex-col">
              <b className="truncate text-[12px] font-medium">{name}</b>
              <small className={`truncate text-[11px] ${GREY}`}>{sub}</small>
            </span>
            {i < 2 ? <Pill>Add</Pill> : <Tick size={15} />}
          </div>
        ))}
      </div>
    </Card>
  );
}

function AnalyticsMock() {
  const bars = [42, 64, 50, 80, 68, 94, 72];
  return (
    <Card className="w-full max-w-[290px] !p-3.5 text-[12px]">
      <div className="flex items-center justify-between">
        <b className="font-medium">Replies by channel</b>
        <small className={`text-[11px] ${GREY}`}>This week</small>
      </div>
      <div className="mt-3 flex h-[78px] items-end gap-2">
        {bars.map((h, i) => (
          <span key={i} className="a-grow-y flex-1 rounded-[4px] bg-[#136cfc]" style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
      <div className="mt-3 flex gap-3 text-[10.5px] text-[#79808f]">
        {[["whatsapp", "WhatsApp"], ["email", "Email"], ["sms", "SMS"]].map(([c, l]) => (
          <span key={l} className="inline-flex items-center gap-1.5">
            <ChannelIcon channel={c} className="h-3 w-3 shrink-0" />
            {l}
          </span>
        ))}
      </div>
    </Card>
  );
}

function CampaignMock() {
  return (
    <Card className="w-full max-w-[290px] !p-3.5 text-[12px]">
      <div className="flex gap-1 rounded-lg bg-mist-2 p-1 text-[11px]">
        {["Email", "SMS", "WhatsApp"].map((t) => (
          <span key={t} className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1 ${t === "Email" ? "bg-white font-medium shadow-sm" : "text-[#79808f]"}`}>
            <ChannelIcon channel={t} className="h-3 w-3 shrink-0" />
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <b className="font-medium">Spring offer</b>
        <Pill tone="green">Sending</Pill>
      </div>
      <span className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-[#eceef1]">
        <b className="a-grow-x block h-full w-[72%] rounded-full bg-accent" />
      </span>
      <small className={`mt-2.5 block text-[11px] ${GREY}`}>Sequence stops when someone replies</small>
    </Card>
  );
}

function AdsMock() {
  return (
    <div className="flex items-center gap-4">
      <div className="flex flex-col gap-2">
        <LogoTile id="facebook" />
        <LogoTile id="instagram" />
        <LogoTile id="googleads" />
      </div>
      <svg viewBox="0 0 40 24" className="h-6 w-10 text-accent" fill="none" aria-hidden>
        <path d="M2 12h32M28 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Card className="flex items-center gap-2.5 !p-3 text-[12px]">
        <Tile tone="blue">
          <Icon name="pipeline" className="h-[15px] w-[15px]" />
        </Tile>
        <span className="flex flex-col">
          <b className="font-medium">Lead created</b>
          <small className={`text-[11px] ${GREY}`}>Follow-up started</small>
        </span>
      </Card>
    </div>
  );
}

function RoutingMock() {
  const people = ["Maya", "Jess", "Sam"];
  return (
    <Card className="w-full max-w-[250px] !p-3.5 text-[12px]">
      <small className={`text-[11px] ${GREY}`}>Round-robin</small>
      <div className="mt-2.5 flex items-center gap-3">
        {people.map((name, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={name} src={personPhoto(name)} alt="" width={36} height={36} loading="lazy" decoding="async" className="a-pick h-9 w-9 rounded-full bg-[#e9edf2] object-cover" style={{ animationDelay: `${k * 2}s` }} />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11.5px] text-[#4b5262]">
        <Icon name="route" className="h-[14px] w-[14px] text-accent" />
        Next lead goes to the next agent
      </div>
    </Card>
  );
}

function WebhookMock() {
  return (
    <div className="flex w-full max-w-[270px] flex-col gap-2.5 text-[12px]">
      <span className={`rounded-[10px] bg-white px-3 py-2.5 font-mono text-[11.5px] text-[#2a2f3a]`}>
        <span className="text-accent">POST</span> /hooks/leads
      </span>
      <span className={`a-in flex items-center gap-2 rounded-[10px] bg-white px-3 py-2.5`} style={{ animationDelay: "0.6s" }}>
        <Tick size={16} />
        <b className="font-medium">Lead created</b>
        <small className={`ml-auto text-[11px] ${GREY}`}>from your store</small>
      </span>
    </div>
  );
}

export interface BentoItem {
  title: string;
  body: string;
  href: string;
  /** `big` cards take half the row; the rest a third. */
  big?: boolean;
  tone: StageKind;
  stage: ReactNode;
}

export const BENTO_ITEMS: BentoItem[] = [
  { title: "Forms & AI chat forms", tone: "lime", body: "Publish a form, or let an AI chat form qualify people and book a slot.", href: "/features/forms", big: true, stage: <FormMock /> },
  { title: "Booking pages", tone: "photo-team", body: "Let customers book you, with reminders and self-serve reschedule.", href: "/features/booking", big: true, stage: <BookingMock /> },
  { title: "AI prospecting", tone: "photo-map", body: "Scan Google Maps by business type and area, deduped against your contacts.", href: "/features/prospecting", stage: <ProspectMock /> },
  { title: "Analytics", tone: "light", body: "Delivery, replies and revenue across every channel, in your currency.", href: "/features/analytics", stage: <AnalyticsMock /> },
  { title: "Campaigns", tone: "blue", body: "Email, SMS and WhatsApp broadcasts and sequences that stop when someone replies.", href: "/features/campaigns", stage: <CampaignMock /> },
  { title: "Lead ads", tone: "photo-forest", body: "Facebook, Instagram and Google Ads lead forms create the lead and start the follow-up.", href: "/features/social", stage: <AdsMock /> },
  { title: "Lead routing", tone: "light", body: "Round-robin new leads to the right agent, and score them to prioritise follow-up.", href: "/features/crm", stage: <RoutingMock /> },
  { title: "Webhooks", tone: "dark", body: "Bring leads in from anywhere, and send data out from any workflow step.", href: "/features/automations", stage: <WebhookMock /> },
];

export function BentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6">
      {items.map((it, i) => (
        <Reveal key={it.title} as="li" delay={(i % 3) * 90} className={`flex ${it.big ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2"}`}>
          <a
            href={it.href}
            className="group flex flex-1 flex-col transition-transform duration-300 hover:-translate-y-0.5"
          >
            <StageBox kind={it.tone} pattern={patternAt(i)} className={`anim rounded-[14px] px-5 py-8 ${it.big ? "min-h-[284px]" : "min-h-[248px]"}`}>
              {it.stage}
            </StageBox>
            <div className="px-1 pt-5">
              <h3 className="text-[17px] font-medium text-ink transition-colors group-hover:text-accent">{it.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-body">{it.body}</p>
            </div>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}
