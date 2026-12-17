import { AppShell, Btn, PillTabs } from "../kit";
import { ChannelTabs, type Col, DataSheet, Frame, PageHead, RowMenu, StatusChip, type Tone } from "./messaging-kit";

/* The email campaigns list: status filter pills and a table with recipients, sent, failed and
   pending counts for every campaign. */

type Status = "draft" | "scheduled" | "completed";

type Campaign = {
  name: string;
  template: string;
  status: Status;
  recipients: number;
  sent: number;
  failed: number;
  pending: number;
  scheduled?: string;
  created: string;
};

const TONE: Record<Status, Tone> = { draft: "neutral", scheduled: "pending", completed: "active" };

const CAMPAIGNS: Campaign[] = [
  { name: "Holiday hours announcement", template: "Holiday hours", status: "scheduled", recipients: 142, sent: 0, failed: 0, pending: 142, scheduled: "12/18/2026, 9:00:00 AM", created: "12/15/2026" },
  { name: "Customer satisfaction survey", template: "Service follow-up", status: "draft", recipients: 0, sent: 0, failed: 0, pending: 0, created: "12/11/2026" },
  { name: "Comfort Plan welcome series", template: "Comfort Plan welcome", status: "completed", recipients: 40, sent: 38, failed: 2, pending: 0, created: "12/10/2026" },
  { name: "Furnace tune-up special", template: "Furnace tune-up special", status: "completed", recipients: 58, sent: 54, failed: 4, pending: 0, created: "12/7/2026" },
  { name: "December newsletter", template: "December newsletter", status: "completed", recipients: 64, sent: 60, failed: 4, pending: 0, created: "12/2/2026" },
  { name: "Water heater flush reminder", template: "Water heater flush", status: "completed", recipients: 96, sent: 93, failed: 3, pending: 0, created: "11/18/2026" },
  { name: "Fall AC check-up offer", template: "Fall check-up", status: "completed", recipients: 81, sent: 79, failed: 2, pending: 0, created: "11/4/2026" },
  { name: "November newsletter", template: "November newsletter", status: "completed", recipients: 61, sent: 59, failed: 2, pending: 0, created: "11/1/2026" },
  { name: "Spring AC tune-up offer", template: "Spring AC tune-up", status: "completed", recipients: 72, sent: 70, failed: 2, pending: 0, created: "10/27/2026" },
  { name: "Maintenance plan renewals", template: "Plan renewal notice", status: "completed", recipients: 47, sent: 47, failed: 0, pending: 0, created: "10/20/2026" },
  { name: "Summer cooling tips", template: "Summer cooling tips", status: "completed", recipients: 55, sent: 55, failed: 0, pending: 0, created: "10/6/2026" },
];

const COLUMNS: Col<Campaign>[] = [
  { id: "name", header: "Name", sortable: true, className: "min-w-[170px] whitespace-nowrap font-medium", cell: (c) => c.name },
  { id: "description", header: "Description", muted: true, cell: (c) => <div className="max-w-[150px] truncate">—</div> },
  { id: "template", header: "Template", muted: true, className: "whitespace-nowrap", cell: (c) => c.template },
  { id: "status", header: "Status", sortable: true, cell: (c) => <StatusChip tone={TONE[c.status]}>{c.status}</StatusChip> },
  { id: "recipients", header: "Recipients", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.recipients },
  { id: "sent", header: "Sent", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.sent },
  { id: "failed", header: "Failed", sortable: true, align: "right", className: "tabular-nums", cell: (c) => c.failed },
  { id: "pending", header: "Pending", sortable: true, align: "right", muted: true, className: "tabular-nums", cell: (c) => c.pending },
  { id: "scheduled", header: "Scheduled", muted: true, className: "whitespace-nowrap", cell: (c) => c.scheduled ?? "—" },
  { id: "created", header: "Created", sortable: true, muted: true, className: "whitespace-nowrap", cell: (c) => c.created },
  { id: "actions", header: "Actions", align: "right", width: 96, cell: () => <RowMenu /> },
];

export function EmailCampaignsScreen() {
  return (
    <AppShell active="Campaigns" title="Campaigns" crumbs={["Campaigns", "Email"]}>
      <Frame>
        <ChannelTabs active="email" />

        <div className="flex flex-col gap-4">
          <PageHead
            title="Email Campaigns"
            description="Create and send email campaigns. Filter by status below."
            actions={
              <>
                <Btn icon="download">Export CSV</Btn>
                <Btn variant="primary" icon="plus">
                  New campaign
                </Btn>
              </>
            }
          />
          <PillTabs
            active={0}
            items={[
              { label: "All statuses" },
              { label: "Draft" },
              { label: "Scheduled" },
              { label: "Sending" },
              { label: "Completed" },
              { label: "Failed" },
            ]}
          />
          <DataSheet columns={COLUMNS} rows={CAMPAIGNS} />
        </div>
      </Frame>
    </AppShell>
  );
}
