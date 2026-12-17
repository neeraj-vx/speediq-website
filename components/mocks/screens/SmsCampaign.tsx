import { AppShell } from "../kit";
import {
  ChannelTabs,
  type Col,
  CrmResults,
  DataSheet,
  Frame,
  ICON_RETRY,
  MBtn,
  PageHead,
  StatusChip,
  type Tone,
} from "./messaging-kit";

/* One SMS campaign: the four counts, the CRM results and every recipient with the state the
   carrier reported (delivered, or undelivered with the reason). */

type Status = "delivered" | "undelivered";

type Recipient = { name: string; phone: string; status: Status; at: string; error?: string };

const TONE: Record<Status, Tone> = { delivered: "active", undelivered: "danger" };
const LABEL: Record<Status, string> = { delivered: "Delivered", undelivered: "Undelivered" };

const RECIPIENTS: Recipient[] = [
  { name: "Luna Underwood", phone: "+14155550100", status: "delivered", at: "12/9/2026, 2:27:32 PM" },
  { name: "Mateo Cardenas", phone: "+14155550101", status: "delivered", at: "12/9/2026, 2:30:32 PM" },
  { name: "Nina Ellison", phone: "+14155550102", status: "delivered", at: "12/9/2026, 2:32:32 PM" },
  { name: "Omar Lindgren", phone: "+14155550103", status: "delivered", at: "12/9/2026, 2:36:32 PM" },
  { name: "Paige Sutton", phone: "+14155550104", status: "undelivered", at: "12/9/2026, 2:35:32 PM", error: "Landline — can't receive SMS" },
  { name: "Quinn Zimmer", phone: "+14155550105", status: "delivered", at: "12/9/2026, 2:32:32 PM" },
  { name: "Rosa Castillo", phone: "+14155550106", status: "delivered", at: "12/9/2026, 2:33:32 PM" },
  { name: "Silas Jensen", phone: "+14155550107", status: "undelivered", at: "12/9/2026, 2:31:32 PM", error: "Phone unreachable" },
  { name: "Tessa Nakamura", phone: "+14155550108", status: "delivered", at: "12/9/2026, 2:34:32 PM" },
  { name: "Uriel Bianchi", phone: "+14155550109", status: "delivered", at: "12/9/2026, 2:28:32 PM" },
  { name: "Vera Holloway", phone: "+14155550110", status: "delivered", at: "12/9/2026, 2:29:32 PM" },
  { name: "Wes Okafor", phone: "+14155550111", status: "undelivered", at: "12/9/2026, 2:37:32 PM", error: "Contact opted out (STOP)" },
  { name: "Ximena Duarte", phone: "+14155550112", status: "delivered", at: "12/9/2026, 2:27:32 PM" },
  { name: "Yusuf Haddad", phone: "+14155550113", status: "delivered", at: "12/9/2026, 2:38:32 PM" },
  { name: "Zoe Fitzgerald", phone: "+14155550114", status: "delivered", at: "12/9/2026, 2:30:32 PM" },
  { name: "Abel Moreau", phone: "+14155550115", status: "undelivered", at: "12/9/2026, 2:33:32 PM", error: "Filtered by the carrier (content/compliance)" },
];

const COLUMNS: Col<Recipient>[] = [
  { id: "contact", header: "Contact", cell: (r) => r.name },
  { id: "phone", header: "Phone", cell: (r) => r.phone },
  { id: "status", header: "Status", cell: (r) => <StatusChip tone={TONE[r.status]}>{LABEL[r.status]}</StatusChip> },
  { id: "sentAt", header: "Sent at", muted: true, cell: (r) => r.at },
  { id: "error", header: "Error", muted: true, cell: (r) => <div className="max-w-[240px] truncate">{r.error ?? "—"}</div> },
];

const STATS: [string, number][] = [
  ["Recipients", 40],
  ["Sent / delivered", 32],
  ["Pending", 0],
  ["Failed", 8],
];

export function SmsCampaignScreen() {
  return (
    <AppShell active="Campaigns" title="Campaigns" crumbs={["Campaigns", "SMS", "Flash sale: drain cleaning"]}>
      <Frame>
        <ChannelTabs active="sms" />

        <PageHead
          title="Flash sale: drain cleaning"
          chip={<StatusChip tone="active">Completed</StatusChip>}
          actions={<MBtn iconPath={ICON_RETRY}>Retry failed</MBtn>}
        />

        <div className="grid grid-cols-4 divide-x divide-zinc-100 overflow-hidden rounded-[12px] border border-zinc-200 bg-white">
          {STATS.map(([label, value]) => (
            <div key={label} className="px-4 py-3">
              <div className="text-[12px] leading-4 text-zinc-500">{label}</div>
              <div className="mt-0.5 text-[18px] font-semibold leading-7 tabular-nums text-[#111111]">{value}</div>
            </div>
          ))}
        </div>

        <CrmResults replies={6} leads={4} won={2} value="$960" />

        <DataSheet columns={COLUMNS} rows={RECIPIENTS} />
      </Frame>
    </AppShell>
  );
}
