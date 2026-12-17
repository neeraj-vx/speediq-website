import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { MockScreen } from "@/components/mocks/MockScreen";
import { VisualStage } from "@/components/mocks/VisualStage";
import { getMock } from "@/components/mocks/registry";

import { defaultPattern, StagePattern, type PatternKind, type PatternTone } from "./StagePattern";

/* A flat blue, grey or slate panel with a screenshot "window" sitting in it. The window
   is offset from the panel's top edge and bleeds off the bottom (and, in corner
   mode, off the side), so the panel reads as a view onto a bigger app.

   PanelFrame draws the panel and window around any children. ShotPanel puts an
   image in it; with `cover` the screenshot fills the window whatever its shape,
   otherwise `zoom` and `start` choose which part of the screenshot shows:
   zoom is the screenshot's width as a multiple of the window, start is the
   point (0..1 of the screenshot's own size) that sits at the window's
   top-left. */

export type Tone = "solidBlue" | "solidLight" | "solidDark" | "solidLime";

const TONE_PATTERN_TONE: Record<Tone, PatternTone> = { solidBlue: "blue", solidLight: "light", solidDark: "dark", solidLime: "lime" };

/* One gap, used on the top and on every side the window does not bleed off, so the
   space round a cropped window is the same all the way round. It is a length, not
   a percentage: percentages would be taken from the panel's width for the side and
   its height for the top, and would never match. */
// --mzoom enlarges the screenshot on phones (1.45x), where the window is so narrow the app text would otherwise be unreadable.
const INSET = "[--inset:22px] [--mzoom:1.45] sm:[--inset:40px] sm:[--mzoom:1] lg:[--inset:60px]";

export const TONE_CLASS: Record<Tone, string> = {
  solidBlue: "g-solid-blue",
  solidLight: "g-solid-light",
  solidDark: "g-solid-dark",
  solidLime: "g-solid-lime",
};

export interface PanelShot {
  src: string;
  alt: string;
}

/** The three Mac dots, sitting in the glass frame's top-left corner. */
function TrafficLights() {
  return (
    <div aria-hidden className="absolute left-3.5 top-[11px] flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
    </div>
  );
}

export function PanelFrame({
  tone,
  mode = "corner",
  side = "right",
  chrome = false,
  photo,
  windowStyle,
  pattern,
  className = "",
  children,
}: {
  tone: Tone;
  /** corner: window offset from one side, bleeds off the other. top: centred, bleeds bottom. */
  mode?: "corner" | "top";
  /** For corner mode: which side of the card the panel sits on. The window bleeds toward it. */
  side?: "right" | "left";
  /** Draw the window as a glass browser: a frosted rim and a Mac-style traffic-light bar. */
  chrome?: boolean;
  /** A real photo behind the window instead of a flat backdrop. */
  photo?: { src: string; position?: string };
  /** Overrides where a chrome window sits, e.g. smaller and lower so the photo shows. Inline, not a class. */
  windowStyle?: CSSProperties;
  /** The line pattern drawn on the flat colour (not on a photo). Defaults by tone. */
  pattern?: PatternKind;
  className?: string;
  children: ReactNode;
}) {
  const patternTone = TONE_PATTERN_TONE[tone];
  const stagePattern = photo ? null : <StagePattern kind={pattern ?? defaultPattern[patternTone]} tone={patternTone} />;
  if (chrome) {
    const pos = windowStyle ? "" : (mode === "top" ? "left-[var(--inset)] right-[var(--inset)] top-[var(--inset)]" : side === "right" ? "left-[var(--inset)] right-0 top-[var(--inset)]" : "left-0 right-[var(--inset)] top-[var(--inset)]");
    const rim = mode === "top" ? "rounded-t-[22px] px-2.5" : side === "right" ? "rounded-tl-[22px] pl-2.5" : "rounded-tr-[22px] pr-2.5";
    const inner = mode === "top" ? "rounded-t-[10px]" : side === "right" ? "rounded-tl-[10px]" : "rounded-tr-[10px]";
    return (
      <div className={`g-panel ${TONE_CLASS[tone]} ${INSET} relative overflow-hidden ${className}`}>
        {stagePattern}
        {photo ? (
          <>
            <Image src={photo.src} alt="" fill sizes="(max-width: 1024px) 100vw, 640px" className="-z-10 object-cover" style={{ objectPosition: photo.position ?? "50% 50%" }} />
            <span aria-hidden className="absolute inset-0 -z-10 bg-black/10" />
          </>
        ) : null}
        <div className={`absolute bottom-0 bg-white/25 pt-9 shadow-[0_24px_60px_-20px_rgba(20,30,110,0.4)] ring-1 ring-white/45 backdrop-blur-xl ${pos} ${rim}`} style={windowStyle}>
          <TrafficLights />
          <div className={`relative h-full overflow-hidden bg-white ${inner}`}>{children}</div>
        </div>
      </div>
    );
  }
  const windowClass =
    mode === "top"
      ? "left-[var(--inset)] right-[var(--inset)] top-[var(--inset)] rounded-t-[10px]"
      : side === "right"
        ? "left-[var(--inset)] right-0 top-[var(--inset)] rounded-tl-[12px]"
        : "left-0 right-[var(--inset)] top-[var(--inset)] rounded-tr-[12px]";
  return (
    <div className={`g-panel ${TONE_CLASS[tone]} ${INSET} relative overflow-hidden ${className}`}>
      {stagePattern}
      <div className={`absolute bottom-0 overflow-hidden bg-white shadow-[0_24px_60px_-20px_rgba(20,30,110,0.4)] ring-1 ring-black/5 ${windowClass}`}>
        {children}
      </div>
    </div>
  );
}

export function ShotPanel({
  shot,
  tone,
  mode = "corner",
  side = "right",
  priority = false,
  sizes,
  zoom = 1.4,
  start = { x: 0, y: 0 },
  cover = false,
  chrome = false,
  photo,
  windowStyle,
  pattern,
  className = "",
}: {
  shot: PanelShot;
  tone: Tone;
  mode?: "corner" | "top";
  side?: "right" | "left";
  priority?: boolean;
  sizes?: string;
  zoom?: number;
  start?: { x: number; y: number };
  /** Fill the whole window whatever its shape, anchored top-left, instead of using `zoom`/`start`. */
  cover?: boolean;
  /** Glass browser window with traffic lights (see PanelFrame). */
  chrome?: boolean;
  photo?: { src: string; position?: string };
  windowStyle?: CSSProperties;
  pattern?: PatternKind;
  className?: string;
}) {
  // The screenshot is drawn `zoom` times wider than its window, so ask next/image
  // for a source that wide; otherwise a small variant is scaled up and looks soft.
  const imageSizes = sizes ?? `(max-width: 1024px) ${Math.round(zoom * 92)}vw, ${Math.round(zoom * 48)}vw`;
  // A screen that has a mockup is drawn as live HTML (see components/mocks) instead of as the image.
  // The mock is enlarged and offset exactly as the image would have been.
  const mock = getMock(shot.src);
  // A visual is an illustration, not a page: it sits straight on the stage with no browser window.
  if (mock?.kind === "visual") {
    return (
      <VisualStage w={mock.size?.w} h={mock.size?.h} toneClass={TONE_CLASS[tone]} patternTone={TONE_PATTERN_TONE[tone]} pattern={pattern} label={mock.label} className={className}>
        <mock.Component />
      </VisualStage>
    );
  }
  if (mock) {
    // The crop on the shot or the call was tuned for the image; the mock's own crop wins.
    const z = mock.zoom ?? zoom;
    const s = mock.start ?? start;
    return (
      <PanelFrame tone={tone} mode={mode} side={side} chrome={chrome} photo={photo} windowStyle={windowStyle} pattern={pattern} className={className}>
        <MockScreen
          label={mock.label}
          className="max-w-none"
          style={{ position: "absolute", left: 0, top: 0, width: `calc(${z * 100}% * var(--mzoom, 1))`, transform: `translate(${-s.x * 100}%, ${-s.y * 100}%)` }}
        >
          <mock.Component />
        </MockScreen>
      </PanelFrame>
    );
  }
  if (cover) {
    return (
      <PanelFrame tone={tone} mode={mode} side={side} chrome={chrome} photo={photo} windowStyle={windowStyle} pattern={pattern} className={className}>
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 1024px) 100vw, 1100px"}
          className="object-cover object-left-top"
        />
      </PanelFrame>
    );
  }
  return (
    <PanelFrame tone={tone} mode={mode} side={side} chrome={chrome} photo={photo} windowStyle={windowStyle} pattern={pattern} className={className}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={2880}
        height={1800}
        priority={priority}
        sizes={imageSizes}
        className="absolute left-0 top-0 h-auto max-w-none"
        style={{ width: `calc(${zoom * 100}% * var(--mzoom, 1))`, transform: `translate(${-start.x * 100}%, ${-start.y * 100}%)` }}
      />
    </PanelFrame>
  );
}
