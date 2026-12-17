"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import Image from "next/image";

import { MockScreen } from "@/components/mocks/MockScreen";
import { getMock } from "@/components/mocks/registry";
import { Icon, type IconName } from "@/components/site/icons";
import { ChannelLogo } from "./ChannelLogos";
import { StagePattern } from "./StagePattern";
import { PillButton } from "@/components/site/pills";
import { Container } from "@/components/site/primitives";
import { SIGN_UP_URL } from "@/lib/landing/links";

/* The light hero: centred headline with one blue highlight chip, two buttons,
   then a full-width blue band. The band has a raised tab in the middle that
   holds the pills; each pill swaps the product screenshot below. Below the md
   breakpoint the pills collapse to icons, and only the open one shows its name
   (at a fixed width, so the tab does not change size as it advances).

   The tab's outline is cut with plain gradients rather than a clip-path so it
   stays crisp at any width: white pieces (the page is white) are laid over one
   continuous gradient, which means the tab and the band can never show a seam.
   All sizes below are in px and match the radii used by the pieces. */

const T = 76; // height of the tab above the band
const RT = 16; // radius of the tab's top corners
const RS = 16; // radius of the concave shoulders where the tab meets the band

const white = "linear-gradient(#fff, #fff)";
const disc = (at: string, r: number, inside: "white" | "clear") =>
  inside === "white"
    ? `radial-gradient(circle at ${at}, #fff ${r - 0.5}px, transparent ${r + 0.5}px)`
    : `radial-gradient(circle at ${at}, transparent ${r - 0.5}px, #fff ${r + 0.5}px)`;

const leftCell: CSSProperties = {
  background: [
    `${white} 0 0 / calc(100% - ${RS}px) 100% no-repeat`,
    `${white} 100% 0 / ${RS}px calc(100% - ${RS}px) no-repeat`,
    `${disc("0 0", RS, "white")} 100% 100% / ${RS}px ${RS}px no-repeat`,
  ].join(", "),
};
const rightCell: CSSProperties = {
  background: [
    `${white} 100% 0 / calc(100% - ${RS}px) 100% no-repeat`,
    `${white} 0 0 / ${RS}px calc(100% - ${RS}px) no-repeat`,
    `${disc("100% 0", RS, "white")} 0 100% / ${RS}px ${RS}px no-repeat`,
  ].join(", "),
};
const tabCell: CSSProperties = {
  background: [
    `${disc(`${RT}px ${RT}px`, RT, "clear")} 0 0 / ${RT}px ${RT}px no-repeat`,
    `${disc(`0 ${RT}px`, RT, "clear")} 100% 0 / ${RT}px ${RT}px no-repeat`,
  ].join(", "),
};

const TABS: { id: string; label: string; icon: IconName; src: string; alt: string }[] = [
  { id: "inbox", label: "Inbox", icon: "inbox", src: "/product/inbox.png", alt: "The SpeedIQ inbox with an email conversation, an AI reply and the contact panel" },
  { id: "ai", label: "AI replies", icon: "sparkle", src: "/product/ai-conversations.png", alt: "AI Conversations showing assistant replies sent and one waiting for review" },
  { id: "crm", label: "CRM", icon: "pipeline", src: "/product/pipeline.png", alt: "A sales pipeline board with leads grouped by stage and deal value" },
  { id: "workflows", label: "Workflows", icon: "branch", src: "/product/workflow.png", alt: "The visual workflow builder with a trigger, a WhatsApp message and a yes/no branch" },
  { id: "campaigns", label: "Campaigns", icon: "megaphone", src: "/product/campaigns.png", alt: "A WhatsApp campaign with its delivery counts, the replies, leads and won deals it produced, and every recipient's status" },
];

export function HeroLight() {
  const [active, setActive] = useState(0);
  // Bumped on a manual pick so choosing the active tab again restarts its fill.
  const [cycle, setCycle] = useState(0);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageHidden, setPageHidden] = useState(false);
  const bandRef = useRef<HTMLDivElement>(null);
  // The tabs advance on their own. The timing is the active tab's fill (a CSS
  // animation): when it ends, the next tab opens. It pauses while the pointer is over
  // the band, when it is off screen and when the page is hidden, and does not run at
  // all for reduced motion (the animation is turned off in globals.css).
  const paused = hover || !inView || pageHidden;
  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setPageHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    select(next);
    document.getElementById(`hero-tab-${TABS[next].id}`)?.focus();
  };

  return (
    <section className="hero-top relative isolate overflow-hidden">
      <div aria-hidden className="hero-grid" />
      <Container className="pt-12 sm:pt-[68px]">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="rise rise-1 text-balance font-display text-[40px] [font-weight:400] leading-[1.12] tracking-[-0.035em] text-ink sm:text-[58px] lg:text-[68px]">
            Every customer conversation in{" "}
            one inbox.
          </h1>
          <p className="rise rise-2 mx-auto mt-6 max-w-2xl text-pretty text-[16.5px] leading-[1.6] text-body sm:text-[18px]">
            WhatsApp, Instagram, Facebook, website chat, email, SMS and calls land in one place, so every lead gets answered, qualified and followed up.
          </p>
          <div className="rise rise-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap [&>a]:w-full sm:[&>a]:w-auto">
            <PillButton href={SIGN_UP_URL} size="lg">
              Get started free
            </PillButton>
            <PillButton href="/product" size="lg" variant="outline">
              See how it works
            </PillButton>
          </div>
          <p className="rise rise-3 mt-4 text-[13px] text-muted">No per-seat fees · Set up in an afternoon</p>
        </div>
      </Container>

      {/* Full-bleed band: runs the whole width of the page, straight edges. */}
      <div ref={bandRef} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="rise rise-4 relative isolate mt-14 bg-[#136cfc] sm:mt-20" style={{ paddingTop: T }}>
        <StagePattern kind="circles" tone="blue" />

        <div className="absolute inset-x-0 top-0 z-20 grid grid-cols-[1fr_auto_1fr]" style={{ height: T }}>
          <div aria-hidden style={leftCell} />
          <div
            role="tablist"
            aria-label="Product areas"
            className="flex max-w-[calc(100vw-2.5rem)] min-w-0 items-center gap-1 overflow-x-auto px-2.5 [scrollbar-width:none] md:gap-2 md:px-3.5 [&::-webkit-scrollbar]:hidden"
            style={tabCell}
          >
            {TABS.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.id}
                  id={`hero-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`hero-panel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative isolate inline-flex h-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] text-[13.5px] font-medium outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:h-12 md:gap-2.5 md:px-5 md:text-[15px] ${
                    on
                      ? "min-w-[7.5rem] gap-1.5 bg-white px-2.5 text-ink shadow-[0_6px_18px_-8px_rgba(3,14,110,0.55)] md:min-w-0"
                      : "w-10 bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/20 md:w-auto"
                  }`}
                >
                  <Icon name={t.icon} className={`h-[18px] w-[18px] shrink-0 md:h-5 md:w-5 ${on ? "text-accent" : "text-white/90"}`} strokeWidth={1.8} />
                  {/* On a phone only the open tab shows its name, so all five fit without scrolling; the rest keep it for screen readers. */}
                  <span className={on ? "" : "sr-only md:not-sr-only"}>{t.label}</span>
                  {on ? (
                    // The whole button fills with a pale wash, left to right, and the next tab opens when it is full.
                    <span aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                      <span
                        key={`${active}-${cycle}`}
                        className="tab-progress block h-full w-full bg-[#dfebfc]"
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                        onAnimationEnd={() => select((active + 1) % TABS.length)}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <div aria-hidden style={rightCell} />
        </div>

        {/* The window is taller than the room it gets, so the band's bottom edge crops it.
            It lines up with the page container; only the band itself goes edge to edge. */}
        <div className="relative mx-auto w-[min(92vw,1480px)] pt-9 sm:pt-16">
          {/* A glass browser window: one thick frosted frame holds the traffic lights,
              and the app sits inside it opaque, with a small radius of its own. */}
          <div className="relative max-h-[88vw] overflow-hidden sm:max-h-[min(56vw,760px)] rounded-t-[22px] bg-white/25 px-2.5 pt-9 shadow-[0_-12px_70px_-18px_rgba(3,14,110,0.55)] ring-1 ring-white/45 backdrop-blur-xl sm:rounded-t-[34px] sm:px-[18px] sm:pt-[48px]">
            <div aria-hidden className="absolute left-4 top-3 flex items-center gap-1.5 sm:left-9 sm:top-[19px] sm:gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
            </div>
            <div className="overflow-hidden rounded-t-[8px] bg-white sm:rounded-t-[12px]">
              <div className="grid [&>*]:[grid-area:1/1]">
                {TABS.map((t, i) => {
                  const on = i === active;
                  const mock = getMock(t.src);
                  return (
                    <div
                      key={t.id}
                      id={`hero-panel-${t.id}`}
                      role="tabpanel"
                      aria-labelledby={`hero-tab-${t.id}`}
                      aria-hidden={!on}
                      className={`transition-opacity duration-500 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
                    >
                      {/* The real app screen, drawn as HTML and scaled to the window (see components/mocks). */}
                      {mock ? (
                        <MockScreen label={t.alt} className="block w-[200%] max-w-none sm:w-full">
                          <mock.Component />
                        </MockScreen>
                      ) : (
                        <Image src={t.src} alt={t.alt} width={2880} height={1800} priority={i === 0} sizes="(max-width: 1500px) 92vw, 1480px" className="block h-auto w-[200%] max-w-none sm:w-full" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Two notifications drifting over the window. Decorative, wide screens only. */}
        <div aria-hidden className="pointer-events-none absolute left-[2.5%] top-[40%] z-30 hidden xl:block">
          <div className="a-float flex w-[250px] items-center gap-3 rounded-[12px] bg-white px-3.5 py-3 shadow-[0_14px_34px_-14px_rgba(3,14,110,0.55)]">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-mist-2"><ChannelLogo id="whatsapp" className="h-[19px] w-[19px]" /></span>
            <span className="flex min-w-0 flex-col text-[12.5px] leading-[1.35]">
              <b className="font-medium text-ink">New WhatsApp message</b>
              <small className="truncate text-[11.5px] text-[#79808f]">Daniela Reyes · AC not cooling</small>
            </span>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute right-[2.5%] top-[86%] z-30 hidden xl:block">
          <div className="a-float-2 flex w-[240px] items-center gap-3 rounded-[12px] bg-white px-3.5 py-3 shadow-[0_14px_34px_-14px_rgba(3,14,110,0.55)]">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent-soft text-accent"><Icon name="sparkle" className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
            <span className="flex min-w-0 flex-col text-[12.5px] leading-[1.35]">
              <b className="font-medium text-ink">AI replied</b>
              <small className="truncate text-[11.5px] text-[#79808f]">Slot held for today, 2 to 4 pm</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
