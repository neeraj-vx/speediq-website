import { AppShell } from "../kit";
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

/* One email campaign's results: the send numbers, delivered / opened / clicked / bounced, the CRM
   results, the template that went out and every recipient with their own engagement. */

type Status = "sent" | "failed" | "bounced";

type Recipient = {
  email: string;
  name: string;
  status: Status;
  opened?: boolean;
  clicked?: boolean;
  retries: number;
  at: string;
  error?: string;
};

const TONE: Record<Status, Tone> = { sent: "active", failed: "danger", bounced: "danger" };

const RECIPIENTS: Recipient[] = [
  { email: "daniela.reyes@example.com", name: "Daniela Reyes", status: "sent", opened: true, clicked: true, retries: 0, at: "12/7/2026, 9:00:03 AM" },
  { email: "marcus.bell@example.com", name: "Marcus Bell", status: "sent", opened: true, retries: 0, at: "12/7/2026, 9:00:03 AM" },
  { email: "greg.sullivan@example.com", name: "Greg Sullivan", status: "failed", retries: 1, at: "12/7/2026, 9:00:04 AM", error: "Recipient address rejected: user unknown" },
  { email: "alan.rowe@example.com", name: "Alan Rowe", status: "sent", opened: true, retries: 0, at: "12/7/2026, 9:00:04 AM" },
  { email: "nora.hughes@example.com", name: "Nora Hughes", status: "sent", retries: 0, at: "12/7/2026, 9:00:05 AM" },
  { email: "lena.ortiz@example.com", name: "Lena Ortiz", status: "sent", opened: true, clicked: true, retries: 0, at: "12/7/2026, 9:00:05 AM" },
  { email: "carlos.mendez@example.com", name: "Carlos Mendez", status: "bounced", retries: 0, at: "12/7/2026, 9:00:06 AM", error: "550 5.1.1 Mailbox does not exist" },
  { email: "hannah.kim@example.com", name: "Hannah Kim", status: "sent", opened: true, retries: 0, at: "12/7/2026, 9:00:06 AM" },
  { email: "priya.nair@example.com", name: "Priya Nair", status: "sent", retries: 0, at: "12/7/2026, 9:00:07 AM" },
  { email: "raymond.ellis@example.com", name: "Raymond Ellis", status: "sent", opened: true, clicked: true, retries: 0, at: "12/7/2026, 9:00:07 AM" },
  { email: "wendy.cho@example.com", name: "Wendy Cho", status: "failed", retries: 1, at: "12/7/2026, 9:00:08 AM", error: "Mailbox full (552 5.2.2)" },
  { email: "dale.foster@example.com", name: "Dale Foster", status: "sent", opened: true, retries: 0, at: "12/7/2026, 9:00:08 AM" },
  { email: "isabel.moreno@example.com", name: "Isabel Moreno", status: "sent", retries: 0, at: "12/7/2026, 9:00:09 AM" },
  { email: "tom.whitaker@example.com", name: "Tom Whitaker", status: "sent", opened: true, retries: 0, at: "12/7/2026, 9:00:09 AM" },
];

/** "Yes" in bold when it happened, a grey dash when it did not. */
function Flag({ on }: { on: boolean }) {
  return on ? <span className="font-medium text-zinc-900">Yes</span> : <span className="text-zinc-500">—</span>;
}

const COLUMNS: Col<Recipient>[] = [
  { id: "select", box: true, header: <Check />, cell: (r) => (r.status === "failed" ? <Check /> : null) },
  { id: "email", header: "Email", className: "whitespace-nowrap", cell: (r) => r.email },
  { id: "name", header: "Name", className: "whitespace-nowrap", cell: (r) => r.name },
  { id: "status", header: "Status", cell: (r) => <StatusChip tone={TONE[r.status]}>{r.status}</StatusChip> },
  { id: "delivered", header: "Delivered", cell: (r) => <Flag on={r.status === "sent"} /> },
  { id: "opened", header: "Opened", cell: (r) => <Flag on={!!r.opened} /> },
  { id: "clicked", header: "Clicked", cell: (r) => <Flag on={!!r.clicked} /> },
  { id: "retries", header: "Retries", align: "right", muted: true, className: "tabular-nums", cell: (r) => r.retries },
  { id: "sentAt", header: "Sent at", muted: true, className: "whitespace-nowrap", cell: (r) => r.at },
  {
    id: "error",
    header: "Error",
    cell: (r) =>
      r.error ? <span className="block max-w-[280px] truncate whitespace-nowrap text-[12px] leading-4 text-red-600">{r.error}</span> : <span className="text-zinc-500">—</span>,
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

export function EmailCampaignScreen() {
  return (
    <AppShell active="Campaigns" title="Campaigns" crumbs={["Campaigns", "Email", "Furnace tune-up special"]}>
      <Frame>
        <ChannelTabs active="email" />

        <PageHead
          title="Furnace tune-up special"
          chip={<StatusChip tone="active">completed</StatusChip>}
          actions={
            <>
              <MBtn iconPath={ICON_RETRY}>Retry 4 failed</MBtn>
              <MBtn icon="trash" danger>
                Delete 4 failed
              </MBtn>
              <MBtn>Back</MBtn>
            </>
          }
        />

        <section>
          <SectionTitle>Overview</SectionTitle>
          <div className="grid grid-cols-5 gap-3">
            <MetricCard label="Total recipients" value={58} />
            <MetricCard label="Sent" value={54} />
            <MetricCard label="Pending" value={0} />
            <MetricCard label="Failed" value={4} />
            <CreditCard net={54} charged={54} refunded={0} />
          </div>
        </section>

        <section>
          <SectionTitle>Engagement</SectionTitle>
          <div className="grid grid-cols-5 gap-3">
            <MetricCard label="Delivered" value={53} sub="98%" />
            <MetricCard label="Opened" value={24} sub="45% open rate" />
            <MetricCard label="Clicked" value={6} sub="11% click rate" />
            <MetricCard label="Bounced" value={1} sub="2%" />
            <MetricCard label="Complaints" value={0} sub="spam reports" />
          </div>
        </section>

        <CrmResults replies={5} leads={3} won={1} value="$1,240" />

        <div className="grid grid-cols-12 gap-6">
          <section className="col-span-4">
            <Panel title="Details">
              <div className="space-y-4">
                <div>
                  <Caption>Template</Caption>
                  <div className="mt-1 text-[14px] font-medium leading-5 text-[#111111]">Furnace tune-up special</div>
                </div>
                <div>
                  <Caption>Subject</Caption>
                  <div className="mt-1 text-[14px] leading-5 text-[#111111]">$79 furnace tune-up, this month only</div>
                </div>
                <div>
                  <div className="mb-1 text-[12px] leading-4 text-[#74746f]">Preview</div>
                  <div
                    className="h-44 w-full overflow-hidden rounded-[12px] border border-zinc-200 bg-white p-2 text-[13px] leading-[1.4] text-black"
                    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                  >
                    <div className="text-[18px] font-bold leading-tight">Furnace tune-up special</div>
                    <div className="mt-2">Hi there,</div>
                    <div className="mt-1">
                      Before the first cold snap, book a 21-point furnace inspection for $79. It&apos;s a flat price this month only, and
                      includes a filter check and a safety test.
                    </div>
                    <div className="mt-2 inline-block rounded-[6px] bg-[#0526d9] px-3 py-1.5 font-bold text-white">Book my tune-up</div>
                  </div>
                </div>
                <DetailLines
                  lines={[
                    [
                      "Sending from:",
                      <span key="from" className="font-mono">
                        brightwater-home-services@send.speediq.ai
                      </span>,
                    ],
                    ["Created", "12/6/2026, 3:12:40 PM"],
                    ["Started", "12/7/2026, 9:00:02 AM"],
                    ["Completed", "12/7/2026, 9:01:11 AM"],
                  ]}
                />
              </div>
            </Panel>
          </section>

          <section className="col-span-8 min-w-0">
            <div className="space-y-3">
              <div className="text-[14px] font-semibold leading-5 text-[#111111]">Recipients (58)</div>
              <DataSheet columns={COLUMNS} rows={RECIPIENTS} />
            </div>
          </section>
        </div>
      </Frame>
    </AppShell>
  );
}
