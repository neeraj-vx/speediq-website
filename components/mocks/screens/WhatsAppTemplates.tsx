import { AppShell, Btn, SelectField } from "../kit";
import { ChannelTabs, Frame, ICON_SYNC, MBtn, PageHead, RowMenu, StatusChip, type Tone } from "./messaging-kit";

/* The WhatsApp templates list: every template with the status Meta gave it (approved, pending,
   rejected with the reason), its category, language and the message body. */

type Status = "approved" | "pending" | "rejected" | "draft";

type Template = {
  name: string;
  status: Status;
  category: "Marketing" | "Utility";
  body: string;
  reason?: string;
};

const LABEL: Record<Status, string> = { approved: "Approved", pending: "Pending", rejected: "Rejected", draft: "Draft" };
const TONE: Record<Status, Tone> = { approved: "active", pending: "pending", rejected: "danger", draft: "neutral" };

const TEMPLATES: Template[] = [
  { name: "tune_up_offer", status: "approved", category: "Marketing", body: "Hi {{1}}, spring is the best time to service your AC. Book a tune-up this month and save 15%. Reply YES and we'll find a time." },
  { name: "appointment_reminder", status: "approved", category: "Utility", body: "Hi {{1}}, a reminder that your technician arrives {{2}}. Reply to this message if you need to reschedule." },
  { name: "comfort_plan_invite", status: "approved", category: "Marketing", body: "Hi {{1}}, our Comfort Plan covers two tune-ups a year, priority scheduling and 10% off repairs for $19/month. Want the details?" },
  { name: "review_request", status: "approved", category: "Utility", body: "Hi {{1}}, thanks for choosing Brightwater! If we did a good job, a quick review would mean a lot to the team." },
  { name: "winter_furnace_check", status: "pending", category: "Marketing", body: "Hi {{1}}, before the first cold snap, book a 21-point furnace inspection for $79." },
  { name: "emergency_promo", status: "rejected", category: "Utility", reason: "Promotional content in a utility category.", body: "Pipe burst? We answer in 20 minutes. Save this number." },
  { name: "booking_confirmation", status: "approved", category: "Utility", body: "Hi {{1}}, you're booked for {{2}}. Your technician will message you when they're on the way." },
  { name: "holiday_hours_notice", status: "draft", category: "Utility", body: "Hi {{1}}, our office closes early on {{2}}. Emergency calls are answered around the clock." },
];

export function WhatsAppTemplatesScreen() {
  return (
    <AppShell active="Templates" title="Templates" crumbs={["Templates", "WhatsApp"]}>
      <Frame>
        <ChannelTabs active="whatsapp" />

        <PageHead
          title="Templates"
          description="Create and manage message templates for WhatsApp campaigns."
          actions={
            <>
              <MBtn iconPath={ICON_SYNC}>Fetch from Meta</MBtn>
              <Btn variant="primary" icon="plus">
                New template
              </Btn>
            </>
          }
        />

        <div className="flex items-center gap-2">
          <SelectField>All statuses</SelectField>
        </div>

        <div className="grid gap-3">
          {TEMPLATES.map((t) => (
            <div key={t.name} className="flex items-center justify-between gap-4 rounded-[16px] border border-zinc-200 bg-white p-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="truncate text-[16px] font-medium leading-6 text-[#111111]">{t.name}</div>
                  <StatusChip tone={TONE[t.status]}>{LABEL[t.status]}</StatusChip>
                  <span className="text-[12px] leading-4 text-[#74746f]">{t.category}</span>
                  <span className="text-[12px] leading-4 text-[#74746f]">en_US</span>
                </div>
                {t.reason ? <div className="mt-1 truncate text-[14px] leading-5 text-red-600">Rejected: {t.reason}</div> : null}
                <div className="mt-1 line-clamp-2 text-[14px] leading-5 text-[#74746f]">{t.body}</div>
              </div>
              <RowMenu vertical />
            </div>
          ))}
        </div>
      </Frame>
    </AppShell>
  );
}
