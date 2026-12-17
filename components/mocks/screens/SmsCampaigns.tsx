import { AppShell, Btn } from "../kit";
import { ChannelTabs, type Col, DataSheet, Frame, PageHead, StatusChip, type Tone } from "./messaging-kit";

/* The SMS campaigns list: name, status and the recipients, sent, pending and failed counts. */

type Status = "draft" | "scheduled" | "sending" | "completed";

type Campaign = { name: string; status: Status; recipients: number; sent: number; pending: number; failed: number };

const TONE: Record<Status, Tone> = { draft: "neutral", scheduled: "pending", sending: "active", completed: "active" };

const CAMPAIGNS: Campaign[] = [
  { name: "Holiday hours notice", status: "scheduled", recipients: 85, sent: 0, pending: 85, failed: 0 },
  { name: "Same-day service offer", status: "sending", recipients: 60, sent: 41, pending: 19, failed: 0 },
  { name: "Comfort Plan promo", status: "draft", recipients: 0, sent: 0, pending: 0, failed: 0 },
  { name: "Appointment reminders", status: "completed", recipients: 28, sent: 26, pending: 0, failed: 2 },
  { name: "Flash sale: drain cleaning", status: "completed", recipients: 40, sent: 32, pending: 0, failed: 8 },
  { name: "Review requests", status: "completed", recipients: 52, sent: 50, pending: 0, failed: 2 },
  { name: "Furnace filter reminder", status: "completed", recipients: 74, sent: 71, pending: 0, failed: 3 },
  { name: "Water heater flush offer", status: "completed", recipients: 33, sent: 33, pending: 0, failed: 0 },
  { name: "Emergency line announcement", status: "completed", recipients: 120, sent: 115, pending: 0, failed: 5 },
  { name: "Spring AC tune-up offer", status: "completed", recipients: 36, sent: 36, pending: 0, failed: 0 },
  { name: "Pipe inspection special", status: "completed", recipients: 29, sent: 27, pending: 0, failed: 2 },
  { name: "Customer satisfaction check", status: "completed", recipients: 45, sent: 44, pending: 0, failed: 1 },
];

const COLUMNS: Col<Campaign>[] = [
  { id: "name", header: "Name", sortable: true, className: "min-w-[170px] font-medium", cell: (c) => c.name },
  {
    id: "status",
    header: "Status",
    sortable: true,
    cell: (c) => (
      <StatusChip tone={TONE[c.status]} className="capitalize">
        {c.status}
      </StatusChip>
    ),
  },
  { id: "recipients", header: "Recipients", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.recipients },
  { id: "sent", header: "Sent", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.sent },
  { id: "pending", header: "Pending", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.pending },
  { id: "failed", header: "Failed", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.failed },
];

export function SmsCampaignsScreen() {
  return (
    <AppShell active="Campaigns" title="Campaigns" crumbs={["Campaigns", "SMS"]}>
      <Frame>
        <ChannelTabs active="sms" />

        <div className="flex flex-col gap-4">
          <PageHead
            title="SMS Campaigns"
            description="Create, schedule, and monitor SMS campaigns."
            actions={
              <>
                <Btn icon="download">Export CSV</Btn>
                <Btn variant="primary" icon="plus">
                  New Campaign
                </Btn>
              </>
            }
          />
          <DataSheet columns={COLUMNS} rows={CAMPAIGNS} />
        </div>
      </Frame>
    </AppShell>
  );
}
