import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { FAQ, FeatureGrid, PageHero } from "@/components/site/blocks";
import { Icon } from "@/components/site/icons";
import { Section, SectionHeader } from "@/components/site/primitives";
import { pageMeta } from "@/lib/landing/seo";

export const metadata = pageMeta(
  "SpeedIQ vs a patchwork of messaging tools",
  "SpeedIQ versus a patchwork of a WhatsApp tool, an email tool, a helpdesk and a CRM: one inbox, one contact record, no per-seat fees.",
  "/compare",
);

type Cell = true | false | string;

const rows: { label: string; speediq: Cell; tools: Cell; channels?: ChannelKey[] }[] = [
  { label: "WhatsApp, Instagram, Facebook, website chat, email, SMS and voice in one inbox", channels: ["whatsapp", "instagram", "facebook", "webchat", "email", "sms", "voice"], speediq: true, tools: "One tool per channel" },
  { label: "One contact record and timeline across channels", speediq: true, tools: "Stitched by hand, if at all" },
  { label: "Website live chat with an AI assistant", channels: ["webchat"], speediq: true, tools: "Separate chat product" },
  { label: "AI replies on WhatsApp and social DMs with hand-off", channels: ["whatsapp", "instagram", "facebook"], speediq: true, tools: "Add-on or integration" },
  { label: "CRM with pipelines, scoring, tasks and routing", speediq: true, tools: "Separate CRM, synced" },
  { label: "Forms, AI chat forms and booking pages", speediq: true, tools: "Two more subscriptions" },
  { label: "No-code workflows across every channel", speediq: true, tools: "Per tool, or a middleware" },
  { label: "Cross-channel analytics and revenue reports", speediq: true, tools: "Spreadsheet" },
  { label: "Pricing", speediq: "Fixed plan, credits per channel, no per-seat fees", tools: "Per seat, per tool" },
];

const values = [
  { icon: "inbox", title: "One workspace, not five", body: "Stop paying for and switching between a separate tool per channel. Every conversation shares one inbox and one record." },
  { icon: "wallet", title: "Pay for the plan, not the heads", body: "Fixed monthly plans with credit buckets for email, AI, SMS and voice. Add teammates within the plan's member limit at no extra cost." },
  { icon: "bolt", title: "Automations without engineering", body: "Trigger, branch and act across channels in one builder. No brittle integrations, no waiting on a sprint." },
  { icon: "chart", title: "Analytics that already line up", body: "Because every channel lives in one platform, delivery, replies and revenue are comparable out of the box." },
] as const;

const faq = [
  { q: "How is SpeedIQ cheaper than separate tools?", a: "There are no per-seat charges. Plans define channel access and member limits, and usage is tracked in channel-specific credit buckets, so the bill does not grow with every hire." },
  { q: "Is migrating off my current tools painful?", a: "SpeedIQ supports CSV imports, guided channel connections, forms, ad and social connections, prospecting, bookings and webhook lead sources. Most teams connect their channels in an afternoon." },
  { q: "What do I lose by consolidating?", a: "Not the features that matter: campaigns, workflows, templates, live chat, booking, forms and analytics all come built in, and they finally share one contact history." },
  { q: "Can I keep a tool I love?", a: "Yes. Project webhooks bring leads in from anywhere, and workflow webhook actions send data out, so SpeedIQ can sit alongside a tool you are not ready to replace." },
];

function CellView({ cell, strong }: { cell: Cell; strong?: boolean }) {
  if (cell === true)
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-[7px] bg-accent text-white">
        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
      </span>
    );
  if (cell === false) return <span className="text-faint">–</span>;
  return <span className={`text-[14px] ${strong ? "font-medium text-ink" : "text-body"}`}>{cell}</span>;
}

/** The channel marks for a row, in a quiet line under its label. */
function RowChannels({ channels }: { channels?: ChannelKey[] }) {
  if (!channels?.length) return null;
  return (
    <span className="mt-2 flex items-center gap-1.5">
      {channels.map((c) => (
        <ChannelIcon key={c} channel={c} className="size-[18px]" />
      ))}
    </span>
  );
}

export default function ComparePage() {
  return (
    <main>
      <PageHero
        eyebrow="Compare"
        title="One platform versus"
        accent="a patchwork of tools."
        lede="Teams stitch together a tool per channel, then pay per seat for each. Here is what changes when the whole loop runs in one workspace."
        secondary={{ label: "See pricing", href: "/pricing" }}
        compact
      />

      <Section size="sm">
        <SectionHeader eyebrow="Feature by feature" title="What you get, side by side." size="sm" />
        {/* Phones: one small card per capability, the two sides next to each other. */}
        <ul className="mt-10 space-y-3 md:hidden">
          {rows.map((r) => (
            <li key={r.label} className="rounded-[16px] bg-[#eef0f3] p-4">
              <p className="text-[15px] font-medium leading-snug text-ink">{r.label}</p>
              <RowChannels channels={r.channels} />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-[10px] bg-white p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">SpeedIQ</p>
                  <div className="mt-1.5">
                    <CellView cell={r.speediq} strong />
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Separate tools</p>
                  <div className="mt-1.5">
                    <CellView cell={r.tools} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Larger screens: the side-by-side table. */}
        <div className="mt-10 hidden overflow-x-auto rounded-[20px] bg-[#eef0f3] p-3 sm:p-5 md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <colgroup>
              <col className="w-[46%]" />
              <col className="w-[22%]" />
              <col className="w-[32%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-black/10">
                <th className="px-4 pb-4 pt-2 text-[14px] font-medium text-muted">Capability</th>
                <th className="px-6 pb-4 pt-2 text-[14px] font-medium text-accent">SpeedIQ</th>
                <th className="px-6 pb-4 pt-2 text-[14px] font-medium text-muted">Separate tools</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-black/10 last:border-b-0">
                  <td className="px-4 py-4 text-[15px] text-ink">
                    {r.label}
                    <RowChannels channels={r.channels} />
                  </td>
                  <td className="bg-white px-6 py-4"><CellView cell={r.speediq} strong /></td>
                  <td className="px-6 py-4"><CellView cell={r.tools} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Why it matters" title="Fewer tools, more context." size="sm" />
        <FeatureGrid items={[...values]} cols={2} className="mt-10" />
      </Section>

      <FAQ items={faq} title="Switching questions, answered." />
    </main>
  );
}
