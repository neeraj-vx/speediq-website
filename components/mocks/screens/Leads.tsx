import { AppShell, Avatar, Btn, PageHeader, PillTabs, SearchField, SelectField } from "../kit";
import { MIcon } from "../icons";
import { SourceChip } from "./crm-kit";

/* The Leads pipeline: a stat strip, filters and a kanban board. The board is wider than the
   window on purpose, like the real one, so the last column is cut off. */

type Lead = { name: string; note?: string; value?: string; source: string; age: string; hot?: boolean; owner?: string };
type Column = { name: string; total: string; leads: Lead[] };

const COLUMNS: Column[] = [
  {
    name: "New",
    total: "$14,830",
    leads: [
      { name: "Daniela Reyes", note: "AC not cooling", value: "$450", source: "whatsapp", age: "18m", owner: "MC" },
      { name: "Marcus Bell", note: "Water heater replacement", value: "$1,850", source: "whatsapp", age: "41m", owner: "RC" },
      { name: "Nora Hughes", note: "Kitchen drain cleaning", value: "$240", source: "live chat", age: "2h", owner: "RC" },
      { name: "Hannah Brooks", note: "Mini-split install, 4 rooms", value: "$7,900", source: "referral", age: "3h", owner: "MC" },
      { name: "Jordan Park", note: "General contractor rough-in", value: "$4,390", source: "instagram", age: "5h", owner: "TB" },
    ],
  },
  {
    name: "Contacted",
    total: "$2,699",
    leads: [
      { name: "Alan Rowe", note: "Whole-home water softener", value: "$1,650", source: "email", age: "3h", owner: "MC" },
      { name: "Lena Ortiz", note: "Kitchen faucet swap", value: "$380", source: "instagram", age: "3h", owner: "TB" },
      { name: "Carlos Mendez", note: "Sewer line camera inspection", value: "$520", source: "live chat", age: "5h", owner: "MC" },
      { name: "Greg Sullivan", note: "Garbage disposal repair", value: "$149", source: "email", age: "2d", owner: "RC" },
    ],
  },
  {
    name: "Qualified",
    total: "$12,528",
    leads: [
      { name: "Raymond Ellis", note: "Furnace replacement", value: "$6,900", source: "Google Ads", age: "3h", owner: "SO" },
      { name: "Priya Nair", note: "Comfort Plan (annual)", value: "$228", source: "whatsapp", age: "5h", owner: "SO" },
      { name: "Hannah Kim", note: "Annual HVAC service, 6 units", value: "$5,400", source: "email", age: "2d", owner: "MC" },
    ],
  },
  {
    name: "Proposal",
    total: "$16,600",
    leads: [
      { name: "Wendy Cho", note: "Bathroom repipe", value: "$4,800", source: "website form", age: "6h", owner: "RC" },
      { name: "Dale Foster", note: "Ductwork replacement", value: "$8,200", source: "Meta Ads", age: "8h", owner: "TB" },
      { name: "Isabel Moreno", note: "Tankless water heater", value: "$3,600", source: "Google Ads", age: "15h", owner: "RC" },
    ],
  },
  {
    name: "Won",
    total: "$9,720",
    leads: [
      { name: "Beatrice Lang", note: "Heat pump install", value: "$9,400", source: "referral", age: "1d", owner: "MC" },
      { name: "Tom Whitaker", note: "Kitchen leak repair", value: "$320", source: "whatsapp", age: "1d", owner: "TB" },
    ],
  },
];

function Card({ l }: { l: Lead }) {
  return (
    <div className="rounded-[10px] border border-[#ececee] bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[13.5px] font-medium text-[#18181b]">{l.name}</span>
        {l.owner ? <Avatar name={l.owner} size={19} /> : null}
      </div>
      {l.note ? <div className="mt-0.5 truncate text-[12px] text-[#71717a]">{l.note}</div> : null}
      <div className="mt-2 flex items-center gap-2">
        {l.value ? <span className="text-[14px] font-semibold tabular-nums text-[#18181b]">{l.value}</span> : null}
        <SourceChip>{l.source}</SourceChip>
        <span className="ml-auto flex items-center gap-1 text-[11.5px] tabular-nums text-[#71717a]">
          {l.hot ? <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" /> : null}
          {l.age}
        </span>
      </div>
    </div>
  );
}

export function LeadsScreen() {
  return (
    <AppShell active="Leads" title="Leads">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col px-8 pt-7">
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

        <div className="mt-5 grid grid-cols-4 divide-x divide-zinc-100 overflow-hidden rounded-[10px] border border-zinc-200 bg-white">
          {[
            ["Open pipeline", "$46,657", "15 open deals"],
            ["Won · last 30 days", "$9,720", "2 deals won"],
            ["Win rate", "100%", "of 2 closed"],
            ["Unassigned", "0", "open deals without an owner"],
          ].map(([label, value, hint]) => (
            <div key={label} className="px-4 py-3">
              <div className="text-[12px] text-zinc-500">{label}</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[18px] font-semibold tabular-nums text-[#111111]">{value}</span>
                <span className="truncate text-[12px] text-[#74746f]">{hint}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <PillTabs items={[{ label: "Sales" }]} active={0} />
          <div className="ml-auto flex items-center gap-2">
            <SearchField placeholder="Search name, email or phone…" className="w-[262px]" />
            <SelectField>All owners</SelectField>
            <SelectField>All sources</SelectField>
            <div className="flex items-center gap-0.5 rounded-[8px] border border-zinc-200 bg-white p-0.5">
              <span className="rounded-[6px] bg-zinc-100 p-1.5 text-zinc-900"><MIcon name="grid" size={16} /></span>
              <span className="rounded-[6px] p-1.5 text-zinc-500"><MIcon name="list" size={16} /></span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 gap-2 overflow-hidden">
          {COLUMNS.map((c) => (
            <div key={c.name} className="flex w-[286px] shrink-0 flex-col rounded-[12px] bg-zinc-100 p-1.5">
              <div className="flex items-center gap-2 px-2.5 pb-2 pt-2 text-[13px]">
                <span className="font-semibold text-[#18181b]">{c.name}</span>
                <span className="text-[#71717a]">{c.leads.length}</span>
                <span className="ml-auto tabular-nums text-[#71717a]">{c.total}</span>
                <MIcon name="plus" size={14} className="text-zinc-400" />
              </div>
              <div className="flex min-h-0 flex-col gap-1.5 overflow-hidden">
                {c.leads.map((l) => (
                  <Card key={l.name} l={l} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
