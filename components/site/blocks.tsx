import type { ReactNode } from "react";

import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { Faq } from "@/components/home/HomeSections";
import { Reveal } from "@/components/home/motion";
import type { Tone } from "@/components/home/ShotPanel";
import { HeroBand } from "@/components/home/HeroBand";
import { patternAt, StagePattern } from "@/components/home/StagePattern";
import { SIGN_UP_URL } from "@/lib/landing/links";

import { Icon, type IconName } from "./icons";
import { PillButton } from "./pills";
import { Button, Checklist, Container, Heading, Lede } from "./primitives";
import { ProductShot, type Shot } from "./ProductShot";

/* Building blocks for the inner pages, in the same look as the home page: a
   white page with a faint grid, flat grey / blue tiles, real product windows on
   solid blue, grey or slate stages, and the black-and-white gradient buttons.
   The FAQ is the home page's own section, so the two never drift apart. */

/** Stage colours for pages that stack several panels, in a repeating order. */
const STAGE_CYCLE: Tone[] = ["solidBlue", "solidLight", "solidLime", "solidDark"];

/** The i-th stage tone in a repeating order. */
export const toneAt = (i: number): Tone => STAGE_CYCLE[i % STAGE_CYCLE.length];

/** Flat tile colours, in the same order as the stage tones. */
const TILE_CYCLE = ["bg-[#eef0f3] text-ink", "bg-[#136cfc] text-white", "on-lime bg-[#c3f84a] text-ink"] as const;
const TILE_TONE = ["light", "blue", "lime"] as const;

/* ------------------------------------------------------------------ */
/* Feature grid                                                        */
/* ------------------------------------------------------------------ */

export interface GridItem {
  icon: IconName;
  /** When the card is about a channel, its channel icon(s) replace the line icon, in their own colours. */
  channels?: ChannelKey[];
  title: string;
  body: string;
  href?: string;
}

export function FeatureGrid({
  items,
  cols = 3,
  className = "",
  tone = "mist",
}: {
  items: GridItem[];
  cols?: 2 | 3 | 4;
  className?: string;
  /** `mist` for cards on the white page, `white` for cards inside a grey surface. */
  tone?: "mist" | "white";
}) {
  const colClass = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  const bg = tone === "white" ? "bg-white hover:bg-white" : "bg-[#eef0f3] hover:bg-[#e3e5e9]";
  const tile = tone === "white" ? "bg-[#eef0f3]" : "bg-white";
  return (
    <div className={`grid gap-3 sm:gap-4 ${colClass} ${className}`}>
      {items.map((item, i) => {
        const chans = item.channels ?? [];
        const inner = (
          <>
            <span className={`flex h-11 w-11 items-center justify-center gap-1 rounded-[11px] ${tile} text-accent`}>
              {chans.length ? (
                chans.map((c) => <ChannelIcon key={c} channel={c} className={chans.length > 1 ? "size-[18px]" : "size-[22px]"} />)
              ) : (
                <Icon name={item.icon} className="h-[21px] w-[21px]" />
              )}
            </span>
            <h3 className="mt-6 font-display text-[20px] sm:mt-10 [font-weight:400] leading-[1.25] tracking-[-0.015em] text-ink">{item.title}</h3>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-body">{item.body}</p>
            {item.href ? (
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-accent">
                Learn more <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            ) : null}
          </>
        );
        const cls = `flex h-full flex-col rounded-[16px] p-6 transition-colors sm:p-7 ${bg}`;
        return (
          <Reveal key={item.title} delay={(i % (cols === 4 ? 4 : 3)) * 70}>
            {item.href ? (
              <a href={item.href} className={cls}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Split feature: text beside a product window on a flat stage          */
/* ------------------------------------------------------------------ */

export function SplitFeature({
  title,
  accent,
  body,
  bullets,
  shot,
  reverse = false,
  cta,
  tone = "solidBlue",
  children,
}: {
  /** Retired label above the title; accepted so older call sites keep compiling. */
  eyebrow?: string;
  title: string;
  accent?: string;
  body: string;
  bullets?: string[];
  shot: Shot;
  reverse?: boolean;
  cta?: { label: string; href: string };
  tone?: Tone;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <article className={`grid items-center gap-8 lg:gap-14 ${reverse ? "lg:grid-cols-[1.12fr_1fr]" : "lg:grid-cols-[1fr_1.12fr]"}`}>
        <div className={`py-2 lg:py-6 ${reverse ? "lg:order-2" : ""}`}>
          <Heading size="sm" accent={accent} as="h3">
            {title}
          </Heading>
          <p className="mt-4 max-w-[32rem] text-[15.5px] leading-[1.7] text-body">{body}</p>
          {bullets ? <Checklist items={bullets} className="mt-6" /> : null}
          {children}
          {cta ? (
            <div className="mt-8">
              <PillButton href={cta.href} variant="light">
                {cta.label}
              </PillButton>
            </div>
          ) : null}
        </div>
        <ProductShot
          shot={shot}
          tone={tone}
          side={reverse ? "left" : "right"}
          className={`min-h-[300px] rounded-[20px] sm:min-h-[400px] lg:min-h-[480px] ${reverse ? "lg:order-1" : ""}`}
        />
      </article>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Steps and stats                                                      */
/* ------------------------------------------------------------------ */

/** Three numbered steps as flat light blue, blue and green tiles. */
export function Steps({ steps, className = "" }: { steps: { icon: IconName; title: string; body: string }[]; className?: string }) {
  return (
    <ol className={`grid gap-3 sm:gap-4 md:grid-cols-3 ${className}`}>
      {steps.map((s, i) => {
        // Only the blue tile takes light text; the light blue and green ones take dark text.
        const blue = i % 3 === 1;
        return (
          <Reveal as="li" key={s.title} delay={i * 90} className={`relative isolate flex min-h-[300px] flex-col overflow-hidden rounded-[20px] p-6 sm:p-7 ${TILE_CYCLE[i % 3]}`}>
            <StagePattern kind={patternAt(i + 2)} tone={TILE_TONE[i % 3]} />
            <div className="flex items-center justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-[11px] ${blue ? "bg-white/15 text-white" : "bg-white text-accent"}`}>
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <span className={`font-display text-[15px] ${blue ? "text-white/70" : "text-muted"}`}>0{i + 1}</span>
            </div>
            <div className="mt-auto pt-14">
              <h3 className="font-display text-[24px] [font-weight:400] leading-[1.2] tracking-[-0.02em]">{s.title}</h3>
              <p className={`mt-3 text-[15px] leading-[1.65] ${blue ? "text-white/85" : "text-body"}`}>{s.body}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

export function StatsStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {stats.map((s, i) => {
        const blue = i % 4 === 1;
        const slate = i % 4 === 2;
        const lime = i % 4 === 3;
        return (
          <Reveal key={s.label} delay={i * 70} className={`relative isolate overflow-hidden rounded-[16px] px-6 py-7 ${blue ? "bg-[#136cfc] text-white" : slate ? "bg-[#152641] text-white" : lime ? "on-lime bg-[#c3f84a] text-ink" : "bg-[#eef0f3] text-ink"}`}>
            <StagePattern kind={patternAt(i)} tone={blue ? "blue" : slate ? "dark" : lime ? "lime" : "light"} />
            <dd className="font-display text-[40px] [font-weight:400] leading-none tracking-[-0.03em] sm:text-[48px]">{s.value}</dd>
            <dt className={`mt-3 text-[14px] leading-snug ${blue || slate ? "text-white/85" : "text-body"}`}>{s.label}</dt>
          </Reveal>
        );
      })}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ (the home page's own section)                                    */
/* ------------------------------------------------------------------ */

export function FAQ({ items, title = "Questions, answered.", lede }: { items: { q: string; a: string }[]; title?: string; eyebrow?: string; lede?: string }) {
  return <Faq items={items} title={title} lede={lede} />;
}

/* ------------------------------------------------------------------ */
/* Sub-page hero                                                       */
/* ------------------------------------------------------------------ */

/**
 * Centred like the home page's hero: plain heading, one line of text, the
 * black and white buttons. With a screenshot, the product sits below in a glass
 * browser window on a blue stage.
 */
export function PageHero({
  title,
  accent,
  lede,
  bullets,
  shot,
  tone = "solidBlue",
  primary = { label: "Get started free", href: SIGN_UP_URL },
  secondary,
  compact = false,
}: {
  /** Retired label above the title; accepted so older call sites keep compiling. */
  eyebrow?: string;
  title: string;
  accent?: string;
  lede: string;
  bullets?: string[];
  shot?: Shot;
  tone?: Tone;
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string };
  compact?: boolean;
}) {
  return (
    <section className="hero-top relative isolate overflow-hidden">
      <div aria-hidden className="hero-grid" />
      <Container className={compact ? "pb-4 pt-12 sm:pb-6 sm:pt-[68px]" : shot ? "pt-12 sm:pt-[68px]" : "pb-6 pt-12 sm:pt-[68px]"}>
        <div className="text-center">
          <div className="mx-auto max-w-4xl">
            <Heading as="h1" size="lg" accent={accent} className="rise rise-1">
              {title}
            </Heading>
            <Lede className="rise rise-2 mx-auto mt-6 max-w-2xl">{lede}</Lede>
          </div>
          {/* The key points: one quiet row (as wide as the page container, so three fit on a line), each with a
              filled tick. No chips or boxes, so it reads as a list and not as a set of buttons. */}
          {bullets ? (
            <ul className="rise rise-2 mx-auto mt-8 flex w-fit max-w-full flex-col items-start gap-3 text-left sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7 sm:gap-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-[14px] leading-[1.4] text-body sm:items-center">
                  <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" className="h-[11px] w-[11px]" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          ) : null}
          {primary || secondary ? (
            <div className="rise rise-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap [&>a]:w-full sm:[&>a]:w-auto">
              {primary ? (
                <Button href={primary.href} size="lg">
                  {primary.label}
                </Button>
              ) : null}
              {secondary ? (
                <Button href={secondary.href} variant="secondary" size="lg">
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
      {/* The same blue band and glass window as the home hero, without its tabs. */}
      {shot ? <HeroBand shot={shot} priority /> : null}
    </section>
  );
}
