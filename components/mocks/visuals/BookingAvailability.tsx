import { MIcon } from "../icons";
import { Toggle } from "../kit";
import { VCard } from "./vkit";

/* Booking, the host's side: the weekly hours a booking page offers, a service with its length and
   buffer, and the dates that are closed. Flat, no dashboard around it. */

const HOURS: [string, string | null][] = [
  ["Mon", "8:00 AM – 5:00 PM"],
  ["Tue", "8:00 AM – 5:00 PM"],
  ["Wed", "8:00 AM – 5:00 PM"],
  ["Thu", "8:00 AM – 5:00 PM"],
  ["Fri", "8:00 AM – 3:00 PM"],
  ["Sat", "9:00 AM – 12:00 PM"],
  ["Sun", null],
];

export function BookingAvailability() {
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 0, top: 0, width: 560, height: 500 }} radius={26}>
        <div className="flex items-center justify-between px-8 pt-7">
          <span className="text-[19px] font-semibold text-[#18181b]" style={{ letterSpacing: "-0.02em" }}>
            Weekly hours
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#f4f5f7] px-3 py-1 text-[12.5px] font-medium text-[#52525b]">
            <MIcon name="globe" size={14} />
            America/Chicago
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2 px-8">
          {HOURS.map(([day, hours]) => (
            <div key={day} className="flex items-center gap-4">
              <Toggle on={hours !== null} />
              <span className={`w-10 text-[14.5px] font-medium ${hours ? "text-[#18181b]" : "text-[#a1a1aa]"}`}>{day}</span>
              {hours ? (
                <span className="flex h-[38px] flex-1 items-center rounded-[10px] bg-[#f4f5f7] px-4 text-[14px] text-[#18181b]">{hours}</span>
              ) : (
                <span className="flex h-[38px] flex-1 items-center px-1 text-[14px] text-[#a1a1aa]">Unavailable</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 px-8">
          <div className="text-[13px] font-medium text-[#71717a]">Closed dates</div>
          <div className="mt-2 flex gap-2">
            <span className="rounded-full bg-[#fdecec] px-3 py-1.5 text-[13px] font-medium text-[#c4302b]">Dec 25 · Closed</span>
            <span className="rounded-full bg-[#fdecec] px-3 py-1.5 text-[13px] font-medium text-[#c4302b]">Jan 1 · Closed</span>
          </div>
        </div>
      </VCard>
    </div>
  );
}
