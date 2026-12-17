import { AppShell, PageHeader, PillTabs } from "../kit";
import { AppBadge, AppCard, GhostIconBtn, Ph, Sheet, SmBtn, TD, TH } from "./crm-kit";

/* Operations, on the Records tab: the Service jobs type. Every row is a job linked to a contact
   (name and phone under the job), with the address, the day, the technician and a status. */

type Job = {
  job: string;
  customer: string;
  phone: string;
  address: string;
  day: string;
  tech: string;
  status: "Scheduled" | "In progress" | "Needs follow-up" | "Completed" | "Cancelled";
  id: string;
};

const JOBS: Job[] = [
  { job: "AC tune-up (promo)", customer: "Sofia Marin", phone: "+15125550163", address: "26 Congress Ave, Austin, TX", day: "Dec 16, 2026", tech: "Jess Whitfield", status: "Cancelled", id: "JOB-2052" },
  { job: "Furnace replacement", customer: "Raymond Ellis", phone: "+15125550118", address: "906 Burnet Rd, Austin, TX", day: "Dec 17, 2026", tech: "Marco Diaz", status: "Scheduled", id: "JOB-2051" },
  { job: "Bathroom repipe", customer: "Wendy Cho", phone: "+15125550177", address: "1450 Anderson Ln, Austin, TX", day: "Dec 18, 2026", tech: "Jess Whitfield", status: "Needs follow-up", id: "JOB-2050" },
  { job: "Annual HVAC service, 6 units", customer: "Hannah Kim", phone: "+15125550131", address: "310 Bouldin Ave, Austin, TX", day: "Dec 19, 2026", tech: "Andre Powell", status: "Scheduled", id: "JOB-2049" },
  { job: "Kitchen faucet swap", customer: "Lena Ortiz", phone: "+15125550189", address: "77 Pecan St, Austin, TX", day: "Dec 16, 2026", tech: "Jess Whitfield", status: "Scheduled", id: "JOB-2048" },
  { job: "Water heater replacement", customer: "Marcus Bell", phone: "+15125550126", address: "1902 Maple St, Austin, TX", day: "Dec 17, 2026", tech: "Marco Diaz", status: "Scheduled", id: "JOB-2047" },
  { job: "AC diagnostic visit", customer: "Daniela Reyes", phone: "+15125550142", address: "4418 Oakmont Dr, Austin, TX", day: "Dec 15, 2026", tech: "Marco Diaz", status: "In progress", id: "JOB-2046" },
  { job: "Water softener install", customer: "Alan Rowe", phone: "+15125550104", address: "58 Rainey St, Austin, TX", day: "Dec 18, 2026", tech: "Andre Powell", status: "Scheduled", id: "JOB-2045" },
  { job: "Sewer line camera inspection", customer: "Carlos Mendez", phone: "+15125550195", address: "415 Riverside Dr, Austin, TX", day: "Dec 14, 2026", tech: "Andre Powell", status: "Completed", id: "JOB-2044" },
  { job: "Kitchen leak repair", customer: "Tom Whitaker", phone: "+15125550157", address: "812 Lavaca St, Austin, TX", day: "Dec 13, 2026", tech: "Jess Whitfield", status: "Completed", id: "JOB-2043" },
];

/** In progress and Scheduled read as active (grey fill), Cancelled is red, the rest are outlined. */
function statusVariant(s: Job["status"]): "secondary" | "destructive" | "outline" {
  if (s === "Cancelled") return "destructive";
  if (s === "Scheduled" || s === "In progress") return "secondary";
  return "outline";
}

function InfoDot() {
  return <Ph name="info" size={16} className="text-zinc-400" />;
}

export function OperationsRecordsScreen() {
  return (
    <AppShell active="Operations" title="Operations">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader title="Operations" description="Subscriptions, billing, and service records for your customers." help />

        <div className="-mx-1 px-1 py-1">
          <PillTabs
            active={1}
            items={[{ label: "Overview" }, { label: "Records" }, { label: "Servers" }, { label: "Agents" }, { label: "Billing" }, { label: "Legacy" }, { label: "Setup" }]}
          />
        </div>

        <AppCard>
          <div className="flex flex-col gap-4 p-5">
            {/* Title and actions */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[14px] font-semibold leading-5 text-[#111827]">
                Service jobs
                <InfoDot />
              </div>
              <div className="flex items-center gap-2">
                <GhostIconBtn name="arrows-clockwise" />
                <SmBtn icon="download-simple">CSV</SmBtn>
                <SmBtn icon="printer">Print</SmBtn>
                <SmBtn>Import CSV</SmBtn>
                <SmBtn variant="primary" icon="plus">New record</SmBtn>
              </div>
            </div>

            {/* Views, status filter, count and search */}
            <div className="flex items-center gap-2">
              <PillTabs active={0} items={[{ label: "All" }, { label: "Active" }]} />
              <InfoDot />
              <span className="mx-1 h-5 w-px bg-zinc-200" />
              <span className="flex h-8 items-center justify-between gap-2 rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px] text-[#18181b]">
                All statuses
                <Ph name="caret-down" size={16} className="text-zinc-500" />
              </span>
              <span className="ml-auto text-[12px] tabular-nums text-[#9ca3af]">1–10 of 10</span>
              <span className="relative flex h-8 w-[288px] items-center rounded-[8px] border border-zinc-200 bg-white pl-9 text-[13px] text-zinc-400">
                <Ph name="magnifying-glass" size={16} className="absolute left-3 text-zinc-400" />
                Search contact, ID or details
              </span>
            </div>

            <Sheet>
              <table className="w-full border-separate border-spacing-0 text-[13px]">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className={TH}>Record</th>
                    <th className={TH}>Address</th>
                    <th className={TH}>Scheduled</th>
                    <th className={TH}>Technician</th>
                    <th className={TH}>Status</th>
                    <th className={TH}>ID</th>
                    <th className={TH} />
                  </tr>
                </thead>
                <tbody>
                  {JOBS.map((j, i) => (
                    <tr key={j.id}>
                      <td className={`${TD} ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>
                        <div className="font-medium text-zinc-900">{j.job}</div>
                        <div className="text-[12px] leading-[18px] text-zinc-400">{j.customer} · {j.phone}</div>
                      </td>
                      <td className={`${TD} ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>{j.address}</td>
                      <td className={`${TD} whitespace-nowrap ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>{j.day}</td>
                      <td className={`${TD} ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>{j.tech}</td>
                      <td className={`${TD} ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>
                        <AppBadge variant={statusVariant(j.status)}>{j.status}</AppBadge>
                      </td>
                      <td className={`${TD} text-zinc-400 ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>{j.id}</td>
                      <td className={`${TD} ${i === JOBS.length - 1 ? "!border-b-0" : ""}`}>
                        <div className="flex justify-end gap-1">
                          <SmBtn icon="chat">Contact</SmBtn>
                          <SmBtn variant="ghost">
                            Open <Ph name="arrow-up-right" size={16} />
                          </SmBtn>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Sheet>
          </div>
        </AppCard>
      </div>
    </AppShell>
  );
}
