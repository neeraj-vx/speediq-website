import { MIcon } from "../icons";
import { VCard } from "./vkit";

/* Booking: the real booking page, large. A hosted booking page is one card: the meeting on the left,
   the month and the open times for the picked day on the right. Drawn flat and by itself, with no
   browser around it. Today is Tue 15 Dec 2026 (nothing is left today), Wed 16 is picked, and Sundays
   and Christmas Day are closed. Canvas 1000 x 560 (see `size` in the registry). */

const LEAD_BLANKS = 2; // December 2026 starts on a Tuesday
const TODAY = 15;
const PICKED = 16;
const CLOSED = new Set([20, 25, 27]);
const SLOTS = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM"];

export function BookingCalendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="absolute inset-0">
      <VCard className="flex overflow-hidden" style={{ left: 0, top: 0, width: 1000, height: 560 }} radius={30}>
        {/* the meeting */}
        <div className="flex w-[300px] shrink-0 flex-col bg-[#f6f7f9] p-9">
          <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#0526d9] text-white">
            <MIcon name="calendar" size={22} />
          </span>
          <div className="mt-4 text-[32px] font-semibold leading-[1.1] text-[#18181b]" style={{ letterSpacing: "-0.03em" }}>
            Free estimate
          </div>
          <p className="mt-3 text-[15px] leading-[1.5] text-[#71717a]">A technician visits, looks at the job and gives you a fixed price. No obligation.</p>
          <div className="mt-6 flex flex-col gap-3 text-[15px] text-[#52525b]">
            <span className="flex items-center gap-2.5">
              <MIcon name="clock" size={18} className="text-[#a1a1aa]" />
              45 min
            </span>
            <span className="flex items-center gap-2.5">
              <MIcon name="globe" size={18} className="text-[#a1a1aa]" />
              America/Chicago
            </span>
          </div>
          <span className="mt-auto text-[12.5px] text-[#a1a1aa]">Powered by SpeedIQ</span>
        </div>

        {/* the month and the times */}
        <div className="min-w-0 flex-1 p-9">
          <div className="text-[22px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.02em" }}>
            Select a date &amp; time
          </div>
          <div className="mt-5 flex gap-10">
            <div className="w-[380px] shrink-0">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[16px] font-semibold text-[#18181b]">December 2026</span>
                <span className="flex items-center gap-4 text-[#71717a]">
                  <MIcon name="caret-right" size={18} className="rotate-180 opacity-40" />
                  <MIcon name="caret-right" size={18} />
                </span>
              </div>
              <div className="grid grid-cols-7 text-center text-[12.5px] font-medium text-[#a1a1aa]">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <span key={d} className="pb-2.5">
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-1.5 text-center text-[15.5px]">
                {Array.from({ length: LEAD_BLANKS }).map((_, i) => (
                  <span key={`b${i}`} />
                ))}
                {days.map((d) => {
                  const open = d > TODAY && !CLOSED.has(d);
                  const picked = d === PICKED;
                  return (
                    <span key={d} className="flex justify-center">
                      <span
                        className={`flex h-[46px] w-[46px] items-center justify-center rounded-full ${
                          picked ? "bg-[#0526d9] font-semibold text-white" : open ? "bg-[#eef3fd] font-semibold text-[#0526d9]" : "text-[#c4c4cb]"
                        } ${d === TODAY ? "underline decoration-2 underline-offset-[6px]" : ""}`}
                      >
                        {d}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-3 text-[16px] font-semibold text-[#18181b]">Wed, Dec 16</div>
              <div className="flex flex-col gap-2">
                {SLOTS.map((t) => {
                  const on = t === "10:00 AM";
                  return (
                    <span
                      key={t}
                      className={`flex h-[46px] items-center justify-center rounded-[12px] text-[15px] font-semibold ${on ? "bg-[#0526d9] text-white" : "bg-[#eef3fd] text-[#0526d9]"}`}
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </VCard>
    </div>
  );
}
