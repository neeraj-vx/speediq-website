import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

import { AppShell, Btn, PageHeader, PillTabs, SearchField, SelectField } from "../kit";
import { MIcon } from "../icons";
import { Check, InitialDot, KpiStrip, PaginationBar, Ph, Sheet, SourceChip, TD, TH } from "./crm-kit";

/* The Leads page in list view: the same KPI strip and filters as the board, then a sheet with one
   row per lead. The 17 leads are the ones on the pipeline board (15 open, 2 won), so every total
   agrees with it. */

type Row = {
  name: string;
  title: string;
  stage: string;
  owner: string;
  source: string;
  campaign?: string;
  value: string;
  /** Which quick-contact icons the row has: email, and the phone trio (call, SMS, WhatsApp). */
  email?: boolean;
  phone?: boolean;
};

const ROWS: Row[] = [
  { name: "Daniela Reyes", title: "AC not cooling", stage: "New", owner: "Maya Collins", source: "whatsapp", value: "$450", email: true, phone: true },
  { name: "Marcus Bell", title: "Water heater replacement", stage: "New", owner: "Riley Chen", source: "whatsapp", value: "$1,850", email: true, phone: true },
  { name: "Nora Hughes", title: "Kitchen drain cleaning", stage: "New", owner: "Riley Chen", source: "live chat", value: "$240", email: true, phone: true },
  { name: "Alan Rowe", title: "Whole-home water softener", stage: "Contacted", owner: "Maya Collins", source: "email", value: "$1,650", email: true, phone: true },
  { name: "Lena Ortiz", title: "Kitchen faucet swap", stage: "Contacted", owner: "Taylor Brooks", source: "instagram", value: "$380" },
  { name: "Raymond Ellis", title: "Furnace replacement", stage: "Qualified", owner: "Sam Ortega", source: "Google Ads", campaign: "Furnace Replacement, Search", value: "$6,900", email: true, phone: true },
  { name: "Priya Nair", title: "Comfort Plan (annual)", stage: "Qualified", owner: "Sam Ortega", source: "whatsapp", value: "$228", email: true, phone: true },
  { name: "Carlos Mendez", title: "Sewer line camera inspection", stage: "Contacted", owner: "Maya Collins", source: "live chat", value: "$520", email: true, phone: true },
  { name: "Wendy Cho", title: "Bathroom repipe", stage: "Proposal", owner: "Riley Chen", source: "website form", value: "$4,800", email: true, phone: true },
  { name: "Jordan Park", title: "General contractor rough-in", stage: "New", owner: "Taylor Brooks", source: "instagram", value: "$4,390" },
  { name: "Hannah Brooks", title: "Mini-split install, 4 rooms", stage: "New", owner: "Maya Collins", source: "referral", value: "$7,900", email: true, phone: true },
  { name: "Hannah Kim", title: "Annual HVAC service, 6 units", stage: "Qualified", owner: "Maya Collins", source: "email", value: "$5,400", email: true, phone: true },
  { name: "Greg Sullivan", title: "Garbage disposal repair", stage: "Contacted", owner: "Riley Chen", source: "email", value: "$149", email: true, phone: true },
  { name: "Dale Foster", title: "Ductwork replacement", stage: "Proposal", owner: "Taylor Brooks", source: "Meta Ads", campaign: "Duct Replacement, Lead Form", value: "$8,200", email: true, phone: true },
  { name: "Isabel Moreno", title: "Tankless water heater", stage: "Proposal", owner: "Riley Chen", source: "Google Ads", campaign: "Tankless Water Heater, Search", value: "$3,600", email: true, phone: true },
  { name: "Beatrice Lang", title: "Heat pump install", stage: "Won", owner: "Maya Collins", source: "referral", value: "$9,400", email: true, phone: true },
  { name: "Tom Whitaker", title: "Kitchen leak repair", stage: "Won", owner: "Taylor Brooks", source: "whatsapp", value: "$320", email: true, phone: true },
];

const COLS = [
  { w: 44 },
  { w: undefined }, // Contact takes the rest
  { w: 170 },
  { w: 130 },
  { w: 110 },
  { w: 120 },
  { w: 150 },
  { w: 104 },
  { w: 124 },
];

/** A fixed 28px slot per quick-contact icon, so each icon sits in the same column on every row. */
function Slot({ channel }: { channel?: Extract<ChannelKey, "email" | "voice" | "sms" | "whatsapp"> }) {
  return <span className="flex h-7 w-7 items-center justify-center">{channel ? <ChannelIcon channel={channel} size={16} /> : null}</span>;
}

export function LeadsListScreen() {
  return (
    <AppShell active="Leads" title="Leads">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col px-8 pb-5 pt-7">
        <PageHeader
          title="Leads"
          description="Your pipeline across every channel."
          actions={
            <>
              <Btn icon="upload">Import</Btn>
              <Btn icon="download">Export CSV</Btn>
              <Btn variant="primary" icon="plus">New lead</Btn>
            </>
          }
        />

        <div className="mt-4">
          <KpiStrip
            items={[
              { label: "Open pipeline", value: "$46,657", hint: "15 open deals" },
              { label: "Won · last 30 days", value: "$9,720", hint: "2 deals won" },
              { label: "Win rate", value: "100%", hint: "of 2 closed" },
              { label: "Unassigned", value: "0", hint: "open deals without an owner" },
            ]}
          />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <PillTabs items={[{ label: "Sales" }]} active={0} />
          <div className="ml-auto flex items-center gap-2">
            <SearchField placeholder="Search name, email or phone…" className="w-[256px]" />
            <SelectField>All owners</SelectField>
            <SelectField>All sources</SelectField>
            <div className="flex items-center gap-0.5 rounded-[12px] border border-zinc-200 bg-white p-0.5">
              <span className="rounded-[8px] p-1.5 text-zinc-500"><MIcon name="grid" size={16} /></span>
              <span className="rounded-[8px] bg-zinc-100 p-1.5 text-zinc-900"><MIcon name="list" size={16} /></span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 flex-col">
          <Sheet fill>
            <table className="w-full table-fixed border-separate border-spacing-0 text-[13px]">
              <colgroup>
                {COLS.map((c, i) => (
                  <col key={i} style={c.w ? { width: c.w } : undefined} />
                ))}
              </colgroup>
              <thead className="bg-zinc-50">
                <tr>
                  <th className={`${TH} !px-0 text-center`}>
                    <span className="flex items-center justify-center"><Check /></span>
                  </th>
                  <th className={TH}>
                    <span className="flex items-center gap-1">Contact <Ph name="caret-up-down" size={14} className="opacity-40" /></span>
                  </th>
                  <th className={TH}>Title</th>
                  <th className={TH}>Stage</th>
                  <th className={TH}>Owner</th>
                  <th className={TH}>Source</th>
                  <th className={TH}>Campaign</th>
                  <th className={`${TH} text-right`}>
                    <span className="flex items-center justify-end gap-1">Value <Ph name="caret-up-down" size={14} className="opacity-40" /></span>
                  </th>
                  <th className={TH} />
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    <td className={`${TD} !px-0 text-center`}>
                      <span className="flex items-center justify-center"><Check /></span>
                    </td>
                    <td className={TD}>
                      <div className="flex min-w-0 items-center gap-2.5">
                        <InitialDot name={r.name} />
                        <span className="truncate font-medium text-zinc-900">{r.name}</span>
                      </div>
                    </td>
                    <td className={TD}>
                      <span className="block truncate">{r.title}</span>
                    </td>
                    <td className={TD}>
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#d4d4d8]" />
                        <span className="truncate">{r.stage}</span>
                      </span>
                    </td>
                    <td className={TD}>
                      <span className="block truncate">{r.owner}</span>
                    </td>
                    <td className={TD}>
                      <SourceChip>{r.source}</SourceChip>
                    </td>
                    <td className={TD}>
                      {r.campaign ? <span className="block truncate">{r.campaign}</span> : <span className="text-zinc-400">—</span>}
                    </td>
                    <td className={`${TD} text-right`}>
                      <span className="font-medium tabular-nums text-zinc-900">{r.value}</span>
                    </td>
                    <td className={TD}>
                      <div className="flex items-center justify-end">
                        <Slot channel={r.email ? "email" : undefined} />
                        <Slot channel={r.phone ? "voice" : undefined} />
                        <Slot channel={r.phone ? "sms" : undefined} />
                        <Slot channel={r.phone ? "whatsapp" : undefined} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Sheet>
          <div className="mt-3 shrink-0">
            <PaginationBar size={25} range="1–17 of 17" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
