import { AppShell, Btn, PageHeader } from "../kit";
import { IconPillTabs, PhIcon } from "./engage-kit";

/* My Bookings: the booking pages the member hosts and a month calendar of the meetings booked
   through them. Today is Tue 15 Dec 2026; the grid opens on Sun 29 Nov like the real one. */

const PAGES = [
  { title: "Free estimate", minutes: 45, upcoming: 7 },
  { title: "Annual HVAC tune-up", minutes: 60, upcoming: 3 },
];

type Meeting = { time: string; who: string };

const MEETINGS: Record<number, Meeting[]> = {
  3: [{ time: "9:00 AM", who: "Daniela Reyes" }],
  7: [{ time: "10:30 AM", who: "Marcus Bell" }],
  10: [{ time: "2:00 PM", who: "Lena Ortiz" }],
  14: [{ time: "3:30 PM", who: "Carlos Mendez" }],
  15: [
    { time: "9:00 AM", who: "Nora Hughes" },
    { time: "1:30 PM", who: "Priya Nair" },
  ],
  16: [{ time: "3:00 PM", who: "Alan Rowe" }],
  17: [{ time: "8:30 AM", who: "Raymond Ellis" }],
  18: [{ time: "11:30 AM", who: "Isabel Moreno" }],
  21: [{ time: "2:00 PM", who: "Dale Foster" }],
  22: [{ time: "10:30 AM", who: "Owen Pruitt" }],
  23: [{ time: "1:00 PM", who: "Beatrice Lang" }],
  28: [{ time: "9:30 AM", who: "Hannah Kim" }],
  29: [{ time: "11:00 AM", who: "Greg Sullivan" }],
  30: [{ time: "3:00 PM", who: "Wendy Cho" }],
};

// Sun 29 Nov .. Sat 9 Jan: six weeks, as the app always draws.
const CELLS: { n: number; out: boolean }[] = [
  { n: 29, out: true },
  { n: 30, out: true },
  ...Array.from({ length: 31 }, (_, i) => ({ n: i + 1, out: false })),
  ...Array.from({ length: 9 }, (_, i) => ({ n: i + 1, out: true })),
];
const TODAY = 15;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function BookingsListScreen() {
  return (
    <AppShell active="Bookings" crumbs={["Bookings", "My"]}>
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        {/* Section tabs (routed, so underlined) */}
        <div className="w-full shadow-[inset_0_-1px_0_#e4e4e7]">
          <div className="inline-flex items-stretch gap-1">
            <span className="relative flex h-9 items-center gap-1.5 whitespace-nowrap px-3 text-[13px] font-medium text-zinc-500">
              <PhIcon name="calendar-blank" size={16} />
              Booking Pages
            </span>
            <span className="relative flex h-9 items-center gap-1.5 whitespace-nowrap px-3 text-[13px] font-medium text-zinc-900 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#0526D9]">
              <PhIcon name="calendar-blank" size={16} />
              My Bookings
            </span>
          </div>
        </div>

        <PageHeader
          title="My Bookings"
          description="Pages you host and meetings assigned to you."
          actions={
            <IconPillTabs
              active={0}
              items={[
                { label: "Calendar", icon: "calendar-dots" },
                { label: "List", icon: "list-bullets" },
              ]}
            />
          }
        />

        {/* Pages I host */}
        <section className="rounded-[12px] border border-zinc-200 bg-white p-5">
          <div className="text-[14px] font-semibold text-[#18181b]">Pages I host</div>
          <div className="mt-3 flex flex-col gap-2">
            {PAGES.map((p) => (
              <div key={p.title} className="flex items-center justify-between gap-2 rounded-[12px] border border-zinc-200 p-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[14px] font-medium text-[#18181b]">
                    <span className="truncate">{p.title}</span>
                    <span className="rounded-[8px] bg-zinc-100 px-2 py-0.5 text-[12px] font-medium text-zinc-600">Round-robin</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[12px] text-[#74746f]">
                    <PhIcon name="clock" size={12} /> {p.minutes} min · America/Chicago
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="mr-1 inline-flex items-center gap-1 text-[12px] text-[#74746f]">
                    <PhIcon name="calendar-dots" size={14} /> {p.upcoming} upcoming
                  </span>
                  <span className="flex h-8 items-center px-3 text-[13px] font-medium text-[#18181b]">Edit</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-[12px] text-zinc-500">
                    <PhIcon name="arrow-square-out" size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Month calendar */}
        <section className="rounded-[12px] border border-zinc-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-[14px] font-semibold text-[#18181b]">December 2026</div>
            <div className="flex items-center gap-1">
              <Btn>Today</Btn>
              <span className="flex h-8 w-8 items-center justify-center rounded-[12px] text-zinc-500">
                <PhIcon name="caret-left" size={16} />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-[12px] text-zinc-500">
                <PhIcon name="caret-right" size={16} />
              </span>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-px overflow-hidden rounded-[12px] border border-zinc-200 bg-zinc-200 text-center">
            {WEEKDAYS.map((w) => (
              <div key={w} className="bg-zinc-50 py-1.5 text-[12px] font-medium text-zinc-500">
                {w}
              </div>
            ))}
            {CELLS.map((c, i) => {
              const meetings = c.out ? [] : (MEETINGS[c.n] ?? []);
              const today = !c.out && c.n === TODAY;
              return (
                <div key={i} className={`min-h-[92px] bg-white p-1.5 text-left ${c.out ? "opacity-40" : ""}`}>
                  <div className={`mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px] ${today ? "bg-[#0526D9] font-semibold text-white" : "text-zinc-500"}`}>{c.n}</div>
                  <div className="flex flex-col gap-1">
                    {meetings.map((m) => (
                      <div key={m.time} className="block w-full truncate rounded-[4px] bg-[#0526D9]/10 px-1 py-0.5 text-left text-[11px] leading-tight text-[#0526D9]">
                        {m.time} {m.who}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
