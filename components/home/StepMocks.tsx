import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/site/icons";

import { ChannelLogo, type ChannelId } from "./ChannelLogos";

/* Custom mockups for the "Up and running" steps. Drawn in the manner of Docsiv's
   marketing mockups: a few calm white cards on a soft light, each whole and about one
   idea, with small type, a hairline edge instead of a shadow, status pills, and a
   frosted ring round the main card. They are drawings, not screenshots, so the
   names and numbers in them are demo data (the same "Brightwater Home Services"
   workspace the product screenshots use). Decorative: the step's own text carries
   the meaning, so the stage that holds them is aria-hidden. */

const GREY = "text-[#79808f]";

/* ── Pieces ── */

export function Stack({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-[330px] flex-col gap-3 text-[12.5px] leading-[1.45] text-ink">{children}</div>;
}

/** A frosted ring round the main card, as a halo with no shadow. */
export function Glass({ children }: { children: ReactNode }) {
  return <div className="w-full">{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`w-full rounded-[14px] bg-white p-4 ${className}`}>{children}</div>;
}

/** The small card that sits above the main one and says what just happened. */
function Toast({ icon, title, sub, end }: { icon: ReactNode; title: string; sub: string; end?: ReactNode }) {
  return (
    <div className="flex w-full items-center gap-3 rounded-[14px] bg-white px-3.5 py-3">
      {icon}
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="truncate text-[12.5px] font-medium">{title}</b>
        <small className={`truncate text-[11.5px] ${GREY}`}>{sub}</small>
      </span>
      {end}
    </div>
  );
}

export function Tile({ children, tone = "grey" }: { children: ReactNode; tone?: "grey" | "blue" }) {
  const cls = tone === "blue" ? "bg-accent-soft text-accent" : "bg-mist-2 text-[#4b5262]";
  return <span className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-lg ${cls}`}>{children}</span>;
}

export function Pill({ children, tone }: { children: ReactNode; tone?: "green" | "amber" | "blue" }) {
  const cls =
    tone === "green" ? "bg-[#e8f7ef] text-[#12714a]" : tone === "amber" ? "bg-[#fff4da] text-[#8a5a00]" : tone === "blue" ? "bg-accent-soft text-accent-ink" : "bg-mist text-[#4b5262]";
  return <span className={`inline-flex flex-none items-center rounded-md px-2 py-[3px] text-[11px] font-medium leading-[1.4] ${cls}`}>{children}</span>;
}

export function Tick({ size = 18 }: { size?: number }) {
  return (
    <span className="grid flex-none place-items-center rounded-full bg-[#16a366] text-white" style={{ width: size, height: size }}>
      <Icon name="check" className="h-[60%] w-[60%]" strokeWidth={3} />
    </span>
  );
}

export function Row({ icon, title, sub, end }: { icon: ReactNode; title: string; sub?: string; end?: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="truncate text-[12.5px] font-medium">{title}</b>
        {sub ? <small className={`truncate text-[11.5px] ${GREY}`}>{sub}</small> : null}
      </span>
      {end}
    </div>
  );
}

/** Slides its child in after a short stagger; used by the step drawings. */
const D = ({ i, children }: { i: number; children: ReactNode }) => (
  <div className="a-in" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
    {children}
  </div>
);

export const LogoTile = ({ id }: { id: ChannelId }) => (
  <Tile>
    <ChannelLogo id={id} className="h-[17px] w-[17px]" />
  </Tile>
);

/* ── 1. Connect your channels ── */

export function ConnectScene() {
  return (
    <Stack>
      <Toast icon={<LogoTile id="whatsapp" />} title="WhatsApp connected" sub="Brightwater Home Services" end={<span className="a-pop" style={{ animationDelay: "0.5s" }}><Tick /></span>} />
      <Glass>
        <Card className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <b className="text-[13px] font-medium">Channels</b>
            <small className={`text-[11.5px] ${GREY}`}>3 of 4 connected</small>
          </div>
          <D i={0}><Row icon={<LogoTile id="whatsapp" />} title="WhatsApp" sub="Business Platform" end={<Pill tone="green">Connected</Pill>} /></D>
          <D i={1}><Row icon={<LogoTile id="instagram" />} title="Instagram" sub="@brightwater.home" end={<Pill tone="green">Connected</Pill>} /></D>
          <D i={2}><Row icon={<LogoTile id="email" />} title="Email" sub="Add one DNS record to verify" end={<Pill tone="amber">Pending</Pill>} /></D>
          <D i={3}><Row icon={<LogoTile id="chat" />} title="Website chat" sub="One script tag" end={<Pill tone="green">Connected</Pill>} /></D>
        </Card>
      </Glass>
    </Stack>
  );
}

/* ── 2. Bring in your leads ── */

const SOURCES: { icon?: IconName; logo?: ChannelId; label: string; n: number }[] = [
  { icon: "form", label: "Forms", n: 31 },
  { icon: "calendar", label: "Booking", n: 12 },
  { logo: "googleads", label: "Google Ads", n: 9 },
  { icon: "map", label: "Map", n: 6 },
];

export function LeadsScene() {
  return (
    <Stack>
      <Toast icon={<LogoTile id="googleads" />} title="New lead from Google Ads" sub="Daniela Reyes · AC not cooling" end={<Pill tone="blue">New</Pill>} />
      <Glass>
        <Card className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <b className="text-[13px] font-medium">Import contacts</b>
            <Pill>CSV</Pill>
          </div>
          <Row icon={<Tile><Icon name="file" className="h-[16px] w-[16px]" /></Tile>} title="leads.csv" sub="248 contacts" end={<Pill tone="green">Imported</Pill>} />
          <span className="block h-1 overflow-hidden rounded-full bg-[#eceef1]">
            <b className="a-grow-x block h-full w-full rounded-full bg-[#16a366]" style={{ animationDelay: "0.4s" }} />
          </span>
          <div className="flex flex-col gap-2">
            <small className={`text-[11.5px] ${GREY}`}>Where new leads come from</small>
            <div className="flex flex-wrap gap-1.5">
              {SOURCES.map((s, i) => (
                <span key={s.label} className={`a-in inline-flex items-center gap-1.5 rounded-lg bg-mist-2 py-1 pl-2 pr-2.5 text-[11.5px]`} style={{ animationDelay: `${1.1 + i * 0.15}s` }}>
                  {s.logo ? (
                    <ChannelLogo id={s.logo} className="h-[13px] w-[13px] shrink-0" />
                  ) : s.icon ? (
                    <Icon name={s.icon} className="h-[13px] w-[13px] text-accent" strokeWidth={1.8} />
                  ) : null}
                  {s.label}
                  <b className="font-medium tabular-nums text-[#4b5262]">{s.n}</b>
                </span>
              ))}
            </div>
          </div>
        </Card>
      </Glass>
    </Stack>
  );
}

/* ── 3. Automate the follow-up ── */

function Step({ icon, title, sub, tone, d = 0, children }: { icon: IconName; title: string; sub?: string; tone?: "blue"; d?: number; children?: ReactNode }) {
  return (
    <div className="a-in relative flex items-start gap-3" style={{ animationDelay: `${0.2 + d * 0.45}s` }}>
      <Tile tone={tone}>
        <Icon name={icon} className="h-[16px] w-[16px]" strokeWidth={1.8} />
      </Tile>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5 pt-[3px]">
        <span className="flex flex-col">
          <b className="text-[12.5px] font-medium">{title}</b>
          {sub ? <small className={`text-[11.5px] ${GREY}`}>{sub}</small> : null}
        </span>
        {children}
      </span>
    </div>
  );
}

export function AutomateScene() {
  return (
    <Stack>
      <Glass>
        <Card className="flex flex-col gap-4">
          <Row icon={<Tile tone="blue"><Icon name="bolt" className="h-[16px] w-[16px]" strokeWidth={1.8} /></Tile>} title="Speed to lead" sub="Workflow" end={<Pill tone="green">On</Pill>} />
          <div className="relative flex flex-col gap-3">
            {/* The line the steps hang on; the tiles sit on top of it. */}
            <span aria-hidden className="absolute bottom-4 left-[14px] top-4 w-px bg-[rgba(18,24,40,0.12)]" />
            <Step icon="users" title="Lead created" sub="From any channel" d={0} />
            <Step icon="sparkle" tone="blue" title="AI replies on WhatsApp" d={1}>
              <span className="block rounded-lg bg-mist-2 px-2.5 py-2 text-[11.5px] leading-[1.45] text-[#3d424d]">Hi Daniela, thanks for reaching out. Which day suits you?</span>
            </Step>
            <Step icon="clock" title="Wait 1 day" sub="Stops if they reply" d={2} />
            <Step icon="check" title="Assign to Maya" sub="Owner of new leads" d={3} />
          </div>
        </Card>
      </Glass>
    </Stack>
  );
}

export const STEP_SCENES = [ConnectScene, LeadsScene, AutomateScene] as const;
