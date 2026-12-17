import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { MIcon, type MIconName } from "../icons";
import { Phone, VCard } from "./vkit";

/* Booking: what happens after someone books, as a short vertical timeline, and the reminder as it lands
   on a phone. Only what the section says: a confirmation with a calendar invite, reminders before the
   meeting, invitees who reschedule or cancel themselves, and a pipeline that stays in sync. */

const STEPS: { icon?: MIconName; channel?: ChannelKey; title: string; sub: string }[] = [
  { channel: "email", title: "Confirmation", sub: "Email with a calendar invite" },
  { icon: "bell", title: "Reminders", sub: "Sent before the meeting" },
  { icon: "calendar", title: "Reschedule or cancel", sub: "Invitees do it themselves" },
  { icon: "check", title: "Pipeline stays in sync", sub: "Bookings update the lead" },
];

const ROW_TOP = 28;
const ROW_STEP = 100;

export function BookingReminders() {
  return (
    <div className="absolute inset-0">
      {/* timeline */}
      <VCard style={{ left: 24, top: 60, width: 316, height: 440 }} radius={24}>
        {/* the active step */}
        <span className="absolute rounded-[16px] bg-[#eef3ff]" style={{ left: 14, right: 14, top: ROW_TOP + ROW_STEP, height: 84 }} />
        {/* line */}
        <span className="absolute w-[2px] rounded-full bg-[#e3e8ef]" style={{ left: 47, top: ROW_TOP + 40, height: ROW_STEP * 3 }} />

        {STEPS.map((s, i) => {
          const on = i === 1;
          return (
            <div key={s.title} className="absolute flex items-center gap-[14px]" style={{ left: 30, right: 24, top: ROW_TOP + i * ROW_STEP, height: 84 }}>
              <span className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full ${on ? "bg-[#0526d9] text-white" : s.channel ? "bg-zinc-100" : "bg-[#e6edff] text-[#0526d9]"}`}>
                {s.channel ? <ChannelIcon channel={s.channel} size={18} /> : s.icon ? <MIcon name={s.icon} size={18} /> : null}
              </span>
              <div className="min-w-0">
                <div className="whitespace-nowrap text-[15px] font-semibold text-[#18181b]">{s.title}</div>
                <div className="mt-[2px] whitespace-nowrap text-[13px] text-[#71717a]">{s.sub}</div>
              </div>
            </div>
          );
        })}
      </VCard>

      {/* the reminder, on a phone */}
      <Phone style={{ left: 366, top: 60, height: 440 }}>
        <div className="absolute inset-x-0 text-center text-[54px] font-semibold leading-none text-[#18181b]" style={{ top: 44, letterSpacing: "-0.04em" }}>
          9:41
        </div>

        <div className="absolute rounded-[20px] bg-white p-[14px]" style={{ left: 12, right: 12, top: 119 }}>
          <div className="flex items-center gap-2">
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[8px] bg-[#0526d9] text-white">
              <MIcon name="calendar" size={14} />
            </span>
            <span className="flex-1 text-[12.5px] font-semibold text-[#52525b]">Reminder</span>
            <span className="text-[12px] text-[#71717a]">now</span>
          </div>
          <div className="mt-[10px] text-[14.5px] font-semibold text-[#18181b]">Furnace tune-up</div>
          <div className="mt-[1px] text-[13.5px] leading-[1.4] text-[#52525b]">Brightwater Home Services</div>
          <div className="text-[13.5px] leading-[1.4] text-[#71717a]">Tue, 10:00 AM</div>
          <div className="mt-3 flex gap-2">
            <span className="flex h-[32px] flex-1 items-center justify-center rounded-[10px] bg-[#f1f3f6] text-[13px] font-medium text-[#18181b]">Reschedule</span>
            <span className="flex h-[32px] flex-1 items-center justify-center rounded-[10px] bg-[#f1f3f6] text-[13px] font-medium text-[#18181b]">Cancel</span>
          </div>
        </div>
      </Phone>
    </div>
  );
}
