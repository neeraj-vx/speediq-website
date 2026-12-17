import { MIcon } from "../icons";
import { Pin, VCard } from "./vkit";

/* Prospecting: a flat map with the scan area drawn as three circles, a handful of pins, the search bar
   and a short results card with the import button. Business names are made up. */

const CX = 300;
const CY = 228;

export function MapScan() {
  return (
    <div className="absolute inset-0">
      <VCard className="overflow-hidden" style={{ left: 24, top: 36, width: 592, height: 440 }} radius={22}>
        <svg width="592" height="440" viewBox="0 0 592 440" className="block" aria-hidden>
          <rect width="592" height="440" fill="#dde6ef" />
          {/* water */}
          <path d="M-10 396 C100 360 210 420 320 384 S500 316 602 346 L602 452 L-10 452Z" fill="#c6d8ec" />
          {/* roads */}
          <g stroke="#ffffff" strokeWidth="12" strokeLinecap="round">
            <path d="M0 120H592M0 248H592M130 0V440M300 0V440M470 0V440" />
          </g>
          <path d="M0 330 592 70" stroke="#ffffff" strokeWidth="12" strokeLinecap="round" />
          {/* scan area: three flat circles */}
          <circle cx={CX} cy={CY} r="172" fill="#1d6bd8" fillOpacity=".1" />
          <circle cx={CX} cy={CY} r="112" fill="#1d6bd8" fillOpacity=".12" />
          <circle cx={CX} cy={CY} r="52" fill="#1d6bd8" fillOpacity=".18" />
          <circle cx={CX} cy={CY} r="8" fill="#1d6bd8" />
          {/* businesses found */}
          <Pin x={236} y={168} scale={1.1} fill="#0f4fb0" />
          <Pin x={350} y={152} />
          <Pin x={400} y={236} scale={1.1} fill="#0f4fb0" />
          <Pin x={338} y={310} />
          <Pin x={204} y={290} />
          <Pin x={150} y={214} />
          <Pin x={440} y={156} />
        </svg>

        {/* search bar */}
        <div className="absolute flex items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5" style={{ left: 20, top: 20, width: 340, height: 46 }}>
          <MIcon name="search" size={17} className="text-zinc-400" />
          <span className="flex-1 truncate text-[14px] text-[#18181b]">Plumbers in Austin, TX</span>
          <span className="text-[12.5px] text-[#71717a]">5 km</span>
          <span className="mock-btn-dark inline-flex h-[34px] items-center rounded-full px-4 text-[13px] font-medium">Scan</span>
        </div>
      </VCard>

      {/* results */}
      <VCard style={{ left: 372, top: 298, width: 248, height: 232 }} radius={20}>
        <div className="px-5 pt-[18px] text-[15px] font-semibold text-[#18181b]">42 businesses</div>
        <div className="mt-1 px-5">
          {[
            ["Cedar Plumbing", "4.8", true],
            ["Bright Drains", "4.9", true],
            ["Lakeside Plumbing", "4.6", false],
          ].map(([name, rating, on]) => (
            <div key={String(name)} className="flex items-center gap-3 py-[9px]">
              <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] ${on ? "bg-[#0526d9] text-white" : "bg-zinc-200"}`}>
                {on ? <MIcon name="check" size={12} weight={2.8} /> : null}
              </span>
              <span className="flex-1 truncate text-[13.5px] text-[#18181b]">{name}</span>
              <span className="text-[13px] text-[#71717a]">
                <span className="text-[#f59e0b]">★</span> {rating}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-5 bottom-[18px]">
          <span className="mock-btn-dark flex h-[38px] items-center justify-center rounded-[10px] text-[13.5px] font-medium">Import to pipeline</span>
        </div>
      </VCard>
    </div>
  );
}
