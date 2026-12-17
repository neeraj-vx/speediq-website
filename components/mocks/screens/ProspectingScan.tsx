import { AppShell, Btn, SelectField } from "../kit";
import { MIcon } from "../icons";
import { Badge, Check, InputBox, OIcon, PageTitle, SmallBtn, sheet } from "./ops-kit";

/* A finished Google Maps scan: "plumbers" around Round Rock, TX. The page lists every business the
   scan found with its phone, email, website and address, and a status (new, imported, duplicate or
   skipped). A few new rows are ticked, so the bar that imports them into a pipeline stage shows. */

type Status = "new" | "imported" | "duplicate" | "skipped";
type Row = { name: string; phone: string; email?: string; address: string; status: Status; selected?: boolean };

const ROWS: Row[] = [
  { name: "Barton Springs Plumbing", phone: "+17375550106", email: "info@bartonspringsplumbing.example", address: "8612 Lamar Blvd, Round Rock, TX", status: "imported" },
  { name: "Hill Country Rooter", phone: "+17375550101", email: "info@hillcountryrooter.example", address: "2193 Research Blvd, Round Rock, TX", status: "imported" },
  { name: "Westlake Plumbing Service", phone: "+17375550111", address: "8944 Congress Ave, Round Rock, TX", status: "imported" },
  { name: "Bee Cave Plumbing", phone: "+17375550114", address: "8744 Parmer Ln, Round Rock, TX", status: "new" },
  { name: "Blue Heron Plumbing", phone: "+17375550102", address: "280 Lamar Blvd, Round Rock, TX", status: "new" },
  { name: "Brushy Creek Plumbing", phone: "+17375550104", address: "3301 Research Blvd, Round Rock, TX", status: "new" },
  { name: "Capital City Plumbing", phone: "+17375550100", email: "info@capitalcityplumbing.example", address: "8199 Burnet Rd, Round Rock, TX", status: "new", selected: true },
  { name: "Cedar Park Plumbing Co", phone: "+17375550108", address: "7015 Congress Ave, Round Rock, TX", status: "new" },
  { name: "Chisholm Trail Rooter", phone: "+17375550113", address: "2750 Lamar Blvd, Round Rock, TX", status: "new" },
  { name: "Dell Diamond Drain Care", phone: "+17375550107", address: "6210 Burnet Rd, Round Rock, TX", status: "skipped" },
  { name: "Domain City Drains", phone: "+17375550112", email: "info@domaincitydrains.example", address: "4634 Congress Ave, Round Rock, TX", status: "new", selected: true },
  { name: "Kenney Fort Plumbing", phone: "+17375550110", email: "info@kenneyfortplumbing.example", address: "3815 Parmer Ln, Round Rock, TX", status: "new", selected: true },
  { name: "Live Oak Plumbing", phone: "+17375550103", email: "info@liveoakplumbing.example", address: "5120 Burnet Rd, Round Rock, TX", status: "new" },
  { name: "Manor Rooter & Sewer", phone: "+17375550115", email: "info@manorrootersewer.example", address: "7950 Congress Ave, Round Rock, TX", status: "new", selected: true },
  { name: "Mesa Verde Pipe Works", phone: "+17375550109", email: "info@mesaverdepipeworks.example", address: "2100 Parmer Ln, Round Rock, TX", status: "new" },
  { name: "Old Settlers Plumbing", phone: "+17375550105", email: "info@oldsettlersplumbing.example", address: "1405 Mays St, Round Rock, TX", status: "duplicate" },
];

function StatusBadge({ status }: { status: Status }) {
  if (status === "imported") return <Badge variant="default">Imported</Badge>;
  if (status === "duplicate") return <Badge variant="secondary">Duplicate</Badge>;
  if (status === "skipped") return <Badge variant="secondary" className="!text-[#74746f]">Skipped</Badge>;
  return null;
}

export function ProspectingScanScreen() {
  const selected = ROWS.filter((r) => r.selected).length;
  const counts = {
    total: ROWS.length,
    fresh: ROWS.filter((r) => r.status === "new").length,
    imported: ROWS.filter((r) => r.status === "imported").length,
  };
  return (
    <AppShell active="Prospecting" title="Prospecting" crumbs={["Prospecting", "Details"]}>
      <div className="relative mx-auto h-full w-full max-w-[1360px] px-8 pt-7">
        <div className="flex flex-col gap-2">
          <span className="flex w-fit items-center gap-1 text-sm text-[#74746f]">
            <MIcon name="arrow-left" size={16} /> All searches
          </span>
          <PageTitle title="plumbers" description="Area: Round Rock, TX" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm text-[#74746f]">
            {counts.total} businesses · {counts.fresh} new · {counts.imported} imported
          </p>
          <SmallBtn>
            <OIcon name="arrow-ccw" size={14} />
            Reset statuses to new
          </SmallBtn>
        </div>

        <div className={`mt-6 ${sheet.surface}`}>
          <table className={sheet.table}>
            <thead className={sheet.thead}>
              <tr>
                <th className={`${sheet.th} w-10 !px-0`}>
                  <span className="flex items-center justify-center">
                    <Check />
                  </span>
                </th>
                {["Business", "Phone", "Email", "Website", "Address", "Status"].map((h) => (
                  <th key={h} className={sheet.th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={sheet.tbody}>
              {ROWS.map((r) => (
                <tr key={r.name} className={r.selected ? sheet.selected : undefined}>
                  <td className={`${sheet.td} w-10 !px-0`}>
                    <span className="flex items-center justify-center">
                      <Check on={r.selected} />
                    </span>
                  </td>
                  <td className={sheet.td}>
                    <div className="font-medium text-zinc-900">{r.name}</div>
                    <div className="text-xs text-zinc-500">Plumber</div>
                  </td>
                  <td className={`${sheet.td} text-zinc-500`}>{r.phone}</td>
                  <td className={`${sheet.td} text-zinc-500`}>{r.email ?? "—"}</td>
                  <td className={`${sheet.td} text-[#0526D9]`}>Link</td>
                  <td className={`${sheet.td} text-zinc-500`}>{r.address}</td>
                  <td className={sheet.td}>
                    <StatusBadge status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* The bar that appears once rows are ticked */}
        <div className="absolute inset-x-8 bottom-4 flex items-center gap-3 rounded-[12px] border border-zinc-200 bg-white p-3 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <span className="text-sm font-medium text-[#111111]">{selected} selected</span>
          <SelectField className="min-w-[150px] justify-between">Default pipeline</SelectField>
          <SelectField className="min-w-[140px] justify-between opacity-50">Default stage</SelectField>
          <InputBox placeholder className="w-40">
            Tag (optional)
          </InputBox>
          <Btn variant="primary" className="ml-auto">
            Import {selected} selected
          </Btn>
        </div>
      </div>
    </AppShell>
  );
}
