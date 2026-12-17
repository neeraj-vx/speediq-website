import { AppShell } from "../kit";
import { MIcon } from "../icons";
import {
  Caption,
  ChannelTabs,
  Check,
  type Col,
  CreditCard,
  CrmResults,
  DataSheet,
  DetailLines,
  Frame,
  ICON_RETRY,
  ICON_SYNC,
  MBtn,
  MetricCard,
  PageHead,
  Panel,
  SectionTitle,
  StatusChip,
  type Tone,
} from "./messaging-kit";

/* One WhatsApp broadcast: the overview numbers, the template it sent, and every recipient with
   their own delivery state (read, delivered, sent or failed, and why). */

type Status = "read" | "delivered" | "sent" | "failed";

type Recipient = { name: string; phone: string; status: Status; retries: number; at: string; error?: string };

const STATUS: Record<Status, { label: string; tone: Tone }> = {
  read: { label: "Read", tone: "active" },
  delivered: { label: "Delivered", tone: "active" },
  sent: { label: "Sent", tone: "neutral" },
  failed: { label: "Failed", tone: "danger" },
};

const LIMIT = "Recipient reached WhatsApp's marketing message limit";
const NOT_ON = "Can't receive WhatsApp messages (not on WhatsApp or blocked you)";

const RECIPIENTS: Recipient[] = [
  { name: "Priya Nair", phone: "+14155550118", status: "read", retries: 0, at: "12/12/2026, 10:00:05 AM" },
  { name: "Beatrice Lang", phone: "+14155550123", status: "read", retries: 0, at: "12/12/2026, 10:00:05 AM" },
  { name: "Daniela Reyes", phone: "+14155550101", status: "delivered", retries: 0, at: "12/12/2026, 10:00:06 AM" },
  { name: "Alan Rowe", phone: "+14155550134", status: "failed", retries: 1, at: "12/12/2026, 10:00:06 AM", error: LIMIT },
  { name: "Marcus Bell", phone: "+14155550102", status: "read", retries: 0, at: "12/12/2026, 10:00:07 AM" },
  { name: "Isabel Moreno", phone: "+14155550127", status: "delivered", retries: 0, at: "12/12/2026, 10:00:07 AM" },
  { name: "Greg Sullivan", phone: "+14155550139", status: "failed", retries: 1, at: "12/12/2026, 10:00:08 AM", error: NOT_ON },
  { name: "Hannah Kim", phone: "+14155550141", status: "delivered", retries: 0, at: "12/12/2026, 10:00:08 AM" },
  { name: "Carlos Mendez", phone: "+14155550136", status: "sent", retries: 0, at: "12/12/2026, 10:00:09 AM" },
  { name: "Tom Whitaker", phone: "+14155550129", status: "read", retries: 0, at: "12/12/2026, 10:00:09 AM" },
  { name: "Lena Ortiz", phone: "+14155550135", status: "delivered", retries: 0, at: "12/12/2026, 10:00:10 AM" },
  { name: "Wendy Cho", phone: "+14155550126", status: "failed", retries: 1, at: "12/12/2026, 10:00:10 AM", error: LIMIT },
  { name: "Dale Foster", phone: "+14155550128", status: "delivered", retries: 0, at: "12/12/2026, 10:00:11 AM" },
  { name: "Raymond Ellis", phone: "+14155550124", status: "read", retries: 0, at: "12/12/2026, 10:00:11 AM" },
];

const COLUMNS: Col<Recipient>[] = [
  { id: "select", box: true, header: <Check />, cell: (r) => (r.status === "failed" ? <Check /> : null) },
  { id: "contact", header: "Contact", className: "whitespace-nowrap", cell: (r) => r.name },
  { id: "phone", header: "Phone", className: "whitespace-nowrap", cell: (r) => r.phone },
  {
    id: "status",
    header: "Status",
    cell: (r) => <StatusChip tone={STATUS[r.status].tone}>{STATUS[r.status].label}</StatusChip>,
  },
  { id: "retries", header: "Retries", align: "right", muted: true, className: "tabular-nums", cell: (r) => r.retries },
  { id: "sentAt", header: "Sent at", muted: true, className: "whitespace-nowrap", cell: (r) => r.at },
  {
    id: "error",
    header: "Last error",
    muted: true,
    cell: (r) => <div className="max-w-[240px] truncate">{r.error ?? "—"}</div>,
  },
  {
    id: "actions",
    header: "Actions",
    width: 112,
    cell: (r) =>
      r.status === "failed" ? (
        <MBtn small iconPath={ICON_SYNC}>
          Retry
        </MBtn>
      ) : (
        "—"
      ),
  },
];

export function WhatsAppCampaignScreen() {
  return (
    <AppShell active="Campaigns" title="Campaigns" crumbs={["Campaigns", "WhatsApp", "Comfort Plan: invite past customers"]}>
      <Frame>
        <ChannelTabs active="whatsapp" />

        <PageHead
          title="Comfort Plan: invite past customers"
          chip={<StatusChip tone="active">Completed</StatusChip>}
          actions={
            <>
              <MBtn iconPath={ICON_RETRY}>Retry 5 failed</MBtn>
              <MBtn icon="trash" danger>
                Delete 5 failed
              </MBtn>
            </>
          }
        />

        <section>
          <SectionTitle>Overview</SectionTitle>
          <div className="grid grid-cols-5 gap-3">
            <MetricCard label="Total recipients" value={30} />
            <MetricCard label="Sent" value={25} />
            <MetricCard label="Delivered / Read" value={23} />
            <MetricCard label="Failed" value={5} />
            <CreditCard />
          </div>
        </section>

        <CrmResults replies={7} leads={4} won={2} value="$912" />

        <div className="grid grid-cols-12 gap-6">
          <section className="col-span-4">
            <Panel title="Details">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Caption>Template Name</Caption>
                    <StatusChip tone="active">Approved</StatusChip>
                  </div>
                  <div className="mt-1 text-[14px] font-medium leading-5 text-[#111111]">comfort_plan_invite</div>
                </div>
                <div>
                  <div className="mb-1 text-[12px] leading-4 text-[#74746f]">Message preview</div>
                  <div className="rounded-[12px] border border-zinc-200 bg-zinc-50 p-3 text-[14px] leading-5 text-[#42423f]">
                    Hi {"{{1}}"}, our Comfort Plan covers two tune-ups a year, priority scheduling and 10% off repairs for $19/month.
                    Want the details?
                  </div>
                </div>
                <DetailLines
                  lines={[
                    ["Created", "12/11/2026, 4:41:08 PM"],
                    ["Started", "12/12/2026, 10:00:04 AM"],
                    ["Completed", "12/12/2026, 10:03:47 AM"],
                  ]}
                />
                <div className="space-y-1.5 border-t border-zinc-100 pt-4">
                  <div className="text-[13px] font-medium leading-4 text-[#111111]">Send rate limit</div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-24 items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] text-zinc-400">
                      No limit
                    </span>
                    <span className="text-[14px] text-[#74746f]">per</span>
                    <span className="flex h-8 w-20 items-center rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] text-[#111111]">
                      1
                    </span>
                    <span className="flex h-8 items-center gap-2 rounded-[8px] border border-zinc-200 bg-white pl-3 pr-2.5 text-[13px] text-[#111111]">
                      days
                      <MIcon name="caret-down" size={14} className="text-zinc-500" />
                    </span>
                    <MBtn>Save</MBtn>
                  </div>
                  <div className="text-[12px] leading-4 text-[#74746f]">
                    No limit — sends as fast as allowed. Set one to stay under Meta&apos;s cap.
                  </div>
                </div>
              </div>
            </Panel>
          </section>

          <section className="col-span-8 min-w-0">
            <div className="space-y-3">
              <div className="text-[14px] font-semibold leading-5 text-[#111111]">Recipients (30)</div>
              <DataSheet columns={COLUMNS} rows={RECIPIENTS} />
            </div>
          </section>
        </div>
      </Frame>
    </AppShell>
  );
}
