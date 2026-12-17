import type { ReactNode } from "react";

import Image from "next/image";

import { defaultPattern, StagePattern, type PatternKind, type PatternTone } from "./StagePattern";

/* The tile a mockup sits on. Tiles are flat: a solid blue or grey, or a real photo with the
   mockup floating on top. No gradients. The photos are the ones already in public/landing. */

export type StageKind = "sky" | "light" | "dark" | "blue" | "lime" | "photo-phone" | "photo-team" | "photo-forest" | "photo-hands" | "photo-map";

const PHOTOS: Record<string, { src: string; position: string }> = {
  "photo-phone": { src: "/landing/hero-phone.jpg", position: "62% 40%" },
  "photo-team": { src: "/landing/solution-team-v2.jpg", position: "30% 50%" },
  "photo-forest": { src: "/landing/closing-happy.jpg", position: "62% 40%" },
  "photo-hands": { src: "/landing/onboarding-handshake-v2.jpg", position: "50% 50%" },
  "photo-map": { src: "/landing/map-aerial.jpg", position: "50% 50%" },
};

const PATTERN_TONE: Partial<Record<StageKind, PatternTone>> = { blue: "blue", light: "light", sky: "light", dark: "dark", lime: "lime" };

export function StageBox({ kind, pattern, className = "", children }: { kind: StageKind; pattern?: PatternKind; className?: string; children: ReactNode }) {
  const photo = PHOTOS[kind];
  const patternTone = PATTERN_TONE[kind];
  const solid = photo ? "bg-[#152641]" : `g-panel stage-${kind}`;
  return (
    <div aria-hidden className={`relative flex items-center justify-center overflow-hidden ${solid} ${className}`}>
      {photo ? (
        <>
          <Image src={photo.src} alt="" fill sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" style={{ objectPosition: photo.position }} />
          <span className="absolute inset-0 bg-black/10" />
        </>
      ) : patternTone ? (
        <StagePattern kind={pattern ?? defaultPattern[patternTone]} tone={patternTone} />
      ) : null}
      <div className="relative z-10 flex w-full justify-center">{children}</div>
    </div>
  );
}
