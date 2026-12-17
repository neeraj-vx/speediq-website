import { PhIcon } from "./engage-kit";

/* A hosted booking page (/book/<slug>) in the split layout: the meeting on the left, the month
   and the open times for the picked day on the right. Not inside the app shell. Today is
   Tue 15 Dec 2026 (nothing left today), Wed 16 is picked, Sundays and Christmas Day are closed. */

const SLOTS = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// December 2026 starts on a Tuesday, so the grid opens with two blanks.
const LEAD_BLANKS = 2;
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TODAY = 15;
const PICKED = 16;
const CLOSED_AFTER_TODAY = new Set([20, 25, 27]); // two Sundays and Christmas Day

function isOpen(d: number) {
  return d > TODAY && !CLOSED_AFTER_TODAY.has(d);
}

export function PublicBookingScreen() {
  return (
    <div className="h-full w-full overflow-hidden bg-[#f9fafb] text-[#111827]" style={{ fontFamily: "var(--font-sans), Inter, system-ui, sans-serif" }}>
      <div className="mx-auto w-full max-w-[896px] px-4 py-10">
        <div className="grid overflow-hidden rounded-[20px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]" style={{ gridTemplateColumns: "minmax(280px,1fr) 2fr" }}>
          {/* Meeting details */}
          <div className="flex flex-col border-r border-[#f3f4f6] p-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111827] text-[14px] font-semibold text-white">FE</div>
            <div className="mt-1 text-[30px] font-semibold leading-9" style={{ letterSpacing: "-0.025em" }}>
              Free estimate
            </div>
            <p className="mt-2 text-[14px] leading-5 text-[#6b7280]">A technician visits, looks at the job and gives you a fixed price. No obligation.</p>
            <div className="mt-5 flex flex-col gap-2.5 text-[14px] text-[#4b5563]">
              <p className="flex items-center gap-2">
                <PhIcon name="clock" size={16} className="text-[#9ca3af]" /> 45 min
              </p>
              <p className="flex items-center gap-1.5 text-[12px] text-[#6b7280]">
                <PhIcon name="globe" size={14} />
                America/Chicago
                <PhIcon name="caret-down" size={12} />
              </p>
            </div>
            <p className="mt-auto pt-8 text-[11px] text-[#9ca3af]">Powered by SpeedIQ</p>
          </div>

          {/* Calendar and times */}
          <div className="p-8">
            <div className="mb-4 text-[18px] font-semibold leading-7">Select a date &amp; time</div>
            <div className="flex gap-8">
              <div className="w-full min-w-0 max-w-sm">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full p-1.5 text-[#6b7280] opacity-30">
                    <PhIcon name="caret-left" size={16} />
                  </span>
                  <p className="text-[14px] font-medium">December 2026</p>
                  <span className="rounded-full p-1.5 text-[#6b7280]">
                    <PhIcon name="caret-right" size={16} />
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((w) => (
                    <div key={w} className="pb-1 text-[10px] font-medium uppercase text-[#9ca3af]" style={{ letterSpacing: "0.025em" }}>
                      {w}
                    </div>
                  ))}
                  {Array.from({ length: LEAD_BLANKS }, (_, i) => (
                    <div key={`b${i}`} />
                  ))}
                  {DAYS.map((d) => {
                    const open = isOpen(d);
                    const active = d === PICKED;
                    const today = d === TODAY;
                    return (
                      <span
                        key={d}
                        className={`relative mx-auto flex h-9 w-9 items-center justify-center rounded-full text-[14px] ${
                          today && !active ? "ring-1 ring-inset ring-[#d1d5db]" : ""
                        } ${active ? "bg-[#111827] font-semibold text-white" : open ? "font-medium text-[#111827]" : "text-[#d1d5db]"}`}
                      >
                        {d}
                        {open && !active ? <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#111827]" /> : null}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="w-52 shrink-0">
                <p className="mb-2 text-[14px] font-medium leading-5">Wednesday, December 16</p>
                <div className="flex max-h-96 flex-col gap-2 overflow-hidden pr-1">
                  {SLOTS.map((s) => (
                    <span key={s} className="whitespace-nowrap rounded-[12px] border border-[#e5e7eb] px-2 py-2.5 text-center text-[14px] font-semibold leading-5 text-[#111827]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
