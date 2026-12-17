import Image from "next/image";

import { MockScreen } from "@/components/mocks/MockScreen";
import { VisualStage } from "@/components/mocks/VisualStage";
import { getMock } from "@/components/mocks/registry";
import { ShotPlaceholder, shotExists, type Shot } from "@/components/site/ProductShot";

import { StagePattern } from "./StagePattern";

/* The home hero's blue band and glass browser window, without the tabs: a full-width mesh-gradient
   band with one product screenshot in a frosted window that the band's bottom edge crops. Used under
   the headline on the inner pages. The window lines up with the page container; only the band goes
   edge to edge. */
/** The whole mock at the window's width, in place of the full-size screenshot. */
function MockHero({ src }: { src: string }) {
  const mock = getMock(src);
  if (!mock) return null;
  return (
    <MockScreen label={mock.label} className="block w-[200%] max-w-none sm:w-full">
      <mock.Component />
    </MockScreen>
  );
}

export function HeroBand({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  // An illustration (a calendar, a form) is shown by itself on the band, with no browser window around it.
  const visual = getMock(shot.src);
  if (visual?.kind === "visual") {
    return (
      <div className="rise rise-4 relative isolate mt-14 overflow-hidden bg-[#136cfc] py-10 sm:mt-20 sm:py-[72px]">
        <StagePattern kind="circles" tone="blue" />
        <VisualStage bare w={visual.size?.w} h={visual.size?.h} label={visual.label} className="mx-auto w-[min(92vw,1100px)]" style={{ aspectRatio: `${visual.size?.w ?? 640} / ${visual.size?.h ?? 560}`, maxWidth: `${(visual.size?.w ?? 640) * 1.15}px` }}>
          <visual.Component />
        </VisualStage>
      </div>
    );
  }
  return (
    <div className="rise rise-4 relative isolate mt-14 overflow-hidden bg-[#136cfc] pt-10 sm:mt-20 sm:pt-[72px]">
      <StagePattern kind="circles" tone="blue" />
      <div className="relative mx-auto w-[min(92vw,1480px)]">
        <div className="relative max-h-[88vw] overflow-hidden sm:max-h-[min(56vw,760px)] rounded-t-[22px] bg-white/25 px-2.5 pt-9 shadow-[0_-12px_70px_-18px_rgba(3,14,110,0.55)] ring-1 ring-white/45 backdrop-blur-xl sm:rounded-t-[34px] sm:px-[18px] sm:pt-[48px]">
          <div aria-hidden className="absolute left-4 top-3 flex items-center gap-1.5 sm:left-9 sm:top-[19px] sm:gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
          </div>
          <div className="overflow-hidden rounded-t-[8px] bg-white sm:rounded-t-[12px]">
            {getMock(shot.src) ? (
              <MockHero src={shot.src} />
            ) : shotExists(shot.src) ? (
              <Image src={shot.src} alt={shot.alt} width={2880} height={1800} priority={priority} sizes="(max-width: 1500px) 92vw, 1480px" className="block h-auto w-[200%] max-w-none sm:w-full" />
            ) : (
              <div className="aspect-[16/9]">
                <ShotPlaceholder label={shot.label ?? shot.alt} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
