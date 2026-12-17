import { pageMeta } from "@/lib/landing/seo";
import { ChannelIcon } from "@/components/channels/channel-icon";
import { DocsShell } from "@/components/landing/docs/DocsShell";
import { docsByGroup } from "@/components/landing/docs/nav";

export const metadata = pageMeta(
  "Documentation: inbox, CRM & automation guides",
  "Guides and reference for the SpeedIQ unified inbox, channels, CRM, forms, booking, automations, lead routing, AI auto-reply, plans and credits.",
  "/docs",
);

export default function DocsIndexPage() {
  const groups = docsByGroup();

  return (
    <DocsShell>
      <h1 className="font-display text-[40px] [font-weight:400] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[52px]">
        Guides &amp; reference
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-body">
        Everything you need to run the SpeedIQ CRM, pipelines, capturing leads, routing, and
        automations. Start with the overview, or jump straight to a topic.
      </p>

      <div className="mt-12 flex flex-col gap-12">
        {groups.map(({ group, items }) => (
          <section key={group}>
            <h2 className="font-display text-[24px] [font-weight:400] tracking-[-0.02em] text-ink">{group}</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <a
                  key={item.slug}
                  href={`/docs/${item.slug}`}
                  className="rounded-[16px] bg-[#eef0f3] p-5 transition-colors hover:bg-[#e3e5e9]"
                >
                  <div className="flex items-center gap-2.5 text-[16px] font-medium text-ink">
                    {item.channels?.map((c) => <ChannelIcon key={c} channel={c} className="size-[18px] shrink-0" />)}
                    {item.title}
                  </div>
                  <div className="mt-1.5 text-[13px] leading-[1.6] text-muted">{item.summary}</div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </DocsShell>
  );
}
