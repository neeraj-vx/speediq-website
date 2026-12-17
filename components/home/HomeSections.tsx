import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { Icon, type IconName } from "@/components/site/icons";
import { PillButton, TextLink } from "@/components/site/pills";
import { Container } from "@/components/site/primitives";

import { BENTO_ITEMS, BentoGrid } from "./Bento";
import { ChannelLogo, type ChannelId } from "./ChannelLogos";
import { CONTROL_ITEMS, ControlGrid } from "./ControlCards";
import { ShotPanel, type PanelShot, type Tone } from "./ShotPanel";
import { StageBox, type StageKind } from "./Stage";
import { patternAt, StagePattern } from "./StagePattern";
import { STEP_SCENES } from "./StepMocks";
import { FaqList } from "./FaqList";
import { UseCaseTabs, type UseCaseItem } from "./UseCaseTabs";
import { Reveal } from "./motion";

/* The home page's shared language. Every section below is built from the same few
   things, which is what makes it read as one site:

   - Section: the same padding, a faint grid and glow at the top, and a white or a
     pale blue-tinted band.
   - SectionTitle: a small label, then a title with one azure chip (the hero's
     device), then one line of text. It eases in when scrolled to.
   - Cards: white, a hairline, 16px corners, with the product on a soft blue stage.
   - Motion: sections reveal on scroll, boxes lift on hover, and the mockups loop
     quietly once on screen. Everything stops for reduced motion.

   Blue is for the chip, the stages and links; the buttons are black and white. */

/* ------------------------------------------------------------------ */
/* Scaffold                                                             */
/* ------------------------------------------------------------------ */

const H2_CLASS =
  "text-balance font-display text-[32px] [font-weight:400] leading-[1.1] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[46px]";

export function SectionTitle({
  title,
  chip,
  lede,
  align = "center",
}: {
  title: ReactNode;
  /** The last words of the title (plain text; the old highlight is gone). */
  chip?: string;
  lede?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <h2 className={H2_CLASS}>
        {title}
        {chip ? (
          <>
            {" "}
            {chip}
          </>
        ) : null}
      </h2>
      {lede ? <p className={`mt-5 text-pretty text-[16.5px] leading-[1.6] text-body sm:text-[17.5px] ${center ? "mx-auto max-w-xl" : "max-w-lg"}`}>{lede}</p> : null}
    </Reveal>
  );
}

export function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative isolate py-20 sm:py-28">
      <Container>{children}</Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Channels                                                             */
/* ------------------------------------------------------------------ */

const CHANNELS: { id: ChannelId; name: string; body: string; href: string; unread: number }[] = [
  { id: "whatsapp", name: "WhatsApp", body: "The official Business Platform, with templates, campaigns and calling.", href: "/features/whatsapp", unread: 3 },
  { id: "instagram", name: "Instagram", body: "DMs, comments and lead ads in the same inbox.", href: "/features/social", unread: 1 },
  { id: "facebook", name: "Facebook", body: "Messenger DMs, comments and lead ads.", href: "/features/social", unread: 2 },
  { id: "chat", name: "Website chat", body: "A live chat widget you add with one script tag.", href: "/features/inbox", unread: 1 },
  { id: "email", name: "Email", body: "Campaigns and replies from your own domain.", href: "/features/email", unread: 4 },
  { id: "sms", name: "SMS", body: "SMS campaigns and conversations in the inbox.", href: "/features/sms", unread: 2 },
  { id: "voice", name: "Voice", body: "Calls in the inbox, including WhatsApp calling.", href: "/features/voice", unread: 1 },
  { id: "googleads", name: "Google Ads", body: "Lead form leads flow straight into your CRM.", href: "/features/social", unread: 5 },
];

export function Channels() {
  return (
    <Section>
      <SectionTitle title="Every channel your customers"
        chip="already use."
        lede="Connect them once, and every conversation lands in the same inbox."
      />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4">
        {CHANNELS.map((c, i) => (
          <Reveal key={c.id} as="li" delay={(i % 4) * 80}>
            <a
              href={c.href}
              className="group relative flex h-full flex-col rounded-[16px] bg-white p-5 ring-1 ring-mist-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-card hover:ring-[#136cfc55] sm:p-6"
            >
              <span className="relative flex h-12 w-12 items-center justify-center rounded-[12px] bg-mist-2 ring-1 ring-mist-line transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-[14px]">
                <ChannelLogo id={c.id} />
                {/* An unread count that pops in turn on each box, as if messages were arriving. */}
                <span
                  aria-hidden
                  className="a-badge absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-medium text-white ring-2 ring-white"
                  style={{ animationDelay: `${i * 0.85}s` }}
                >
                  {c.unread}
                </span>
              </span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="absolute right-5 top-5 h-4 w-4 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:right-6 sm:top-6">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="block pt-7 sm:pt-9">
                <span className="block text-[17px] font-medium text-ink sm:text-[18px]">{c.name}</span>
                <span className="mt-1.5 block text-[14px] leading-[1.55] text-body sm:text-[14.5px]">{c.body}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Workspace: stacked cards                                             */
/* ------------------------------------------------------------------ */

export interface WorkspaceItem {
  title: string;
  body: string;
  /** Short feature chips; one that names channels carries their icons. */
  chips: (string | { label: string; channels: ChannelKey[] })[];
  cta: { label: string; href: string };
  shot: PanelShot;
  tone: Tone;
  /** Crop of the screenshot shown in the panel (see ShotPanel). */
  zoom?: number;
  start?: { x: number; y: number };
  mode?: "corner" | "top";
  /** A real photo behind the window, and where the (smaller) window sits over it. */
  photo?: { src: string; position?: string };
  windowStyle?: CSSProperties;
}

function WorkspaceCard({ item, index, total }: { item: WorkspaceItem; index: number; total: number }) {
  // From the large breakpoint up, each card pins under the header and the next
  // one slides over it. Below that they simply stack. The card itself is not
  // wrapped in a reveal: a wrapper would become the sticky element's parent and
  // end the stacking.
  return (
    <article className="grid grid-cols-1 rounded-[16px] bg-white p-2 shadow-[0_1px_2px_rgba(11,15,25,0.04),0_24px_48px_-32px_rgba(11,15,25,0.3)] ring-1 ring-mist-line lg:sticky lg:top-24 lg:grid-cols-[0.82fr_1.18fr]">
      <div className="flex flex-col px-5 pb-7 pt-6 sm:px-8 sm:pt-8 lg:px-10 lg:pb-10 lg:pt-10">
        <span className="text-[13px] tabular-nums text-muted">
          0{index + 1} / 0{total}
        </span>
        <h3 className="mt-6 font-display text-[30px] [font-weight:400] leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]">{item.title}</h3>
        <p className="mt-4 max-w-[28rem] text-[15.5px] leading-[1.7] text-body">{item.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {item.chips.map((chip) => {
            const c = typeof chip === "string" ? { label: chip, channels: [] as ChannelKey[] } : chip;
            return (
              <li key={c.label} className="inline-flex items-center gap-1.5 rounded-md bg-mist-2 px-3 py-1 text-[13px] font-medium text-body">
                {c.channels.map((ch) => (
                  <ChannelIcon key={ch} channel={ch} className="size-3.5 shrink-0" />
                ))}
                {c.label}
              </li>
            );
          })}
        </ul>
        <div className="mt-8 lg:mt-auto lg:pt-10">
          <TextLink href={item.cta.href}>{item.cta.label}</TextLink>
        </div>
      </div>
      <ShotPanel
        shot={item.shot}
        tone={item.tone}
        mode={item.mode ?? "corner"}
        zoom={item.zoom}
        start={item.start}
        chrome
        photo={item.photo}
        windowStyle={item.windowStyle}
        className="min-h-[300px] rounded-[10px] sm:min-h-[400px] lg:min-h-[470px]"
      />
    </article>
  );
}

export function Workspace({ items }: { items: WorkspaceItem[] }) {
  return (
    <Section>
      <SectionTitle title="One workspace, from first message to" chip="signed deal." />
      <div className="mt-12 space-y-5 sm:mt-16">
        {items.map((item, i) => (
          <WorkspaceCard key={item.title} item={item} index={i} total={items.length} />
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Everything around the conversation                                   */
/* ------------------------------------------------------------------ */

export function Everything() {
  return (
    <Section>
      <SectionTitle title="And everything around the"
        chip="conversation."
        lede="Capture leads, reach out, measure what works and connect your other tools, without leaving the workspace."
      />
      <BentoGrid items={BENTO_ITEMS} />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Steps                                                                */
/* ------------------------------------------------------------------ */

const STEP_TONES: StageKind[] = ["light", "blue", "lime"];

export function StepsBand({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <Section>
      <SectionTitle title="Up and running in" chip="an afternoon." lede="No engineers needed." />
      <ol className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-3">
        {steps.map((s, i) => {
          const Scene = STEP_SCENES[i];
          return (
            <Reveal key={s.title} as="li" delay={i * 110} className="flex flex-col">
              {/* The stage: a drawing of the step on a soft blue light. Decorative. */}
              <StageBox kind={STEP_TONES[i] ?? "light"} pattern={patternAt(i + 2)} className="anim min-h-[384px] rounded-[14px] px-5 py-8">
                {Scene ? <Scene /> : null}
              </StageBox>
              <div className="px-1 pt-6">
                <span className="text-[13px] tabular-nums text-muted">
                  0{i + 1} / 0{steps.length}
                </span>
                <h3 className="mt-3 font-display text-[24px] [font-weight:400] leading-[1.2] tracking-[-0.025em] text-ink">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-body">{s.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Use cases                                                            */
/* ------------------------------------------------------------------ */

export function UseCases({ items }: { items: UseCaseItem[] }) {
  return (
    <Section>
      <SectionTitle title="Built for teams that live in"
        chip="conversations."
        lede="Wherever customers expect a quick reply, the work stays in one place."
      />
      <Reveal className="mt-10 sm:mt-14">
        <UseCaseTabs items={items} />
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Trust and control                                                    */
/* ------------------------------------------------------------------ */

export function Control() {
  return (
    <Section>
      <SectionTitle title="Add everyone."
        chip="Keep control."
        lede="Roles, privacy and workspaces that let a growing team work from one place without exposing customer data."
      />
      <ControlGrid items={CONTROL_ITEMS} />
      <div className="mt-10 flex justify-center">
        <TextLink href="/why-us">Why teams choose SpeedIQ</TextLink>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                  */
/* ------------------------------------------------------------------ */

export function Faq({ items, title = "Questions, answered.", lede }: { items: { q: string; a: string }[]; title?: string; lede?: string }) {
  return (
    <Section>
      <SectionTitle title={title} lede={lede} />
      <div className="mx-auto mt-12 max-w-3xl sm:mt-14">
        <FaqList items={items} />
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Capability ticker                                                    */
/* ------------------------------------------------------------------ */

const TICKER: ({ icon: IconName; label: string } | { channel: ChannelKey; label: string })[] = [
  { icon: "inbox", label: "Unified inbox" },
  { icon: "sparkle", label: "AI assistant" },
  { icon: "pipeline", label: "CRM & pipelines" },
  { icon: "branch", label: "Workflows" },
  { icon: "form", label: "Forms" },
  { icon: "calendar", label: "Booking pages" },
  { icon: "map", label: "AI prospecting" },
  { icon: "megaphone", label: "Campaigns" },
  { channel: "sms", label: "SMS" },
  { channel: "voice", label: "Voice & calling" },
  { icon: "chart", label: "Analytics" },
  { icon: "route", label: "Lead routing" },
];

/** A slow ticker of what is in the box, as grey tags, between the hero and the first section. */
export function Ticker() {
  const row = TICKER.map((t) => (
    <span key={t.label} className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] bg-mist-2 px-4 py-2.5 text-[14.5px] font-medium text-[#4b5262]">
      {"channel" in t ? (
        <ChannelIcon channel={t.channel} className="h-[16px] w-[16px]" />
      ) : (
        <Icon name={t.icon} className="h-[16px] w-[16px] text-accent" strokeWidth={1.8} />
      )}
      {t.label}
    </span>
  ));
  return (
    <section aria-label="What is included" className="py-10 sm:py-14">
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track">
          <div className="flex shrink-0">{row}</div>
          <div aria-hidden className="flex shrink-0">{row}</div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* At a glance: four tiles, each a plain fact                           */
/* ------------------------------------------------------------------ */

const GLANCE_CHANNELS: { id: ChannelId; name: string }[] = [
  { id: "whatsapp", name: "WhatsApp" },
  { id: "instagram", name: "Instagram" },
  { id: "facebook", name: "Facebook" },
  { id: "chat", name: "Website chat" },
  { id: "email", name: "Email" },
  { id: "sms", name: "SMS" },
  { id: "voice", name: "Voice" },
  { id: "googleads", name: "Google Ads" },
];

export function Glance() {
  const tile = "relative isolate flex min-h-[300px] flex-col sm:min-h-[380px] justify-between overflow-hidden rounded-[20px] p-6";
  const big = "font-display text-[84px] [font-weight:400] leading-none tracking-[-0.04em]";
  return (
    <Section>
      <SectionTitle title="A calmer way to run" chip="every conversation." lede="Fewer tabs, one record per customer, and a bill that does not grow with every hire." />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* A photo with the product floating on it, and one plain number over it. */}
        <Reveal className={`${tile} bg-[#152641]`}>
          <Image src="/landing/hero-phone.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 300px" className="object-cover" style={{ objectPosition: "60% 40%" }} />
          <div aria-hidden className="a-float relative flex items-center gap-3 self-start rounded-[12px] bg-white px-3.5 py-3 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)]">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-mist-2">
              <ChannelLogo id="whatsapp" className="h-[19px] w-[19px]" />
            </span>
            <span className="flex min-w-0 flex-col text-[12.5px] leading-[1.35]">
              <b className="font-medium text-ink">New WhatsApp message</b>
              <small className="truncate text-[11.5px] text-[#79808f]">Daniela Reyes · AC not cooling</small>
            </span>
          </div>
          <div className="relative rounded-[14px] bg-white p-4">
            <span className={`${big} block text-[52px] text-ink`}>8</span>
            <span className="mt-1 block text-[14px] leading-[1.45] text-body">channels, one inbox.</span>
          </div>
        </Reveal>

        <Reveal delay={90} className={`${tile} bg-[#136cfc] text-white`}>
          <StagePattern kind="fan" tone="blue" />
          <span className="text-[13.5px] font-medium opacity-70">Pricing</span>
          <div>
            <span className={`${big} block`}>0</span>
            <span className="mt-3 block max-w-[15rem] text-[15px] leading-[1.5]">per-seat fees. You pay for the plan, not the heads.</span>
          </div>
        </Reveal>

        <Reveal delay={180} className={`${tile} on-lime bg-[#c3f84a] text-ink`}>
          <StagePattern kind="circles" tone="lime" />
          <span className="text-[13.5px] font-medium text-[#4f5d1a]">Language</span>
          <div>
            <span className={`${big} block`}>2</span>
            <span className="mt-3 block max-w-[15rem] text-[15px] leading-[1.5] text-body">interfaces: English and Arabic, with full right-to-left support.</span>
          </div>
        </Reveal>

        <Reveal delay={270} className={`${tile} bg-[#eef0f3]`}>
          <StagePattern kind="waves" tone="light" />
          <div className="flex flex-wrap gap-1.5">
            {GLANCE_CHANNELS.map((c) => (
              <span key={c.name} className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-3 py-1.5 text-[13px] font-medium text-[#4b5262]">
                <ChannelLogo id={c.id} className="h-[14px] w-[14px] shrink-0" />
                {c.name}
              </span>
            ))}
          </div>
          <div>
            <span className={`${big} block text-ink`}>1</span>
            <span className="mt-3 block max-w-[15rem] text-[15px] leading-[1.5] text-body">inbox, and one record per customer across all of them.</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
