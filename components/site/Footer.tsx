import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { featureGroups, resourceItems } from "@/components/landing/nav-data";
import { StagePattern } from "@/components/home/StagePattern";
import { LOGIN_URL, SIGN_UP_URL } from "@/lib/landing/links";

import { LogoMark } from "./icons";
import { PillButton, TextLink } from "./pills";

const legal = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Acceptable use", href: "/legal/acceptable-use" },
  { label: "DPA", href: "/legal/dpa" },
  { label: "Refunds", href: "/legal/refund" },
];

const company = [
  { name: "Product", href: "/product" },
  { name: "Pricing", href: "/pricing" },
  ...resourceItems.map((item) => ({ name: item.name, href: item.href })),
  { name: "Log in", href: LOGIN_URL },
];

function Column({ title, items }: { title: string; items: { name: string; href: string; channel?: ChannelKey }[] }) {
  return (
    <div className="border-l-[3px] border-[#eef0f3] pl-5">
      <h4 className="font-display text-[18px] [font-weight:400] tracking-[-0.01em] text-ink">{title}</h4>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.name}>
            <a href={item.href} className={`text-[14.5px] text-body transition-colors hover:text-ink ${item.channel ? "inline-flex items-center gap-2" : ""}`}>
              {item.channel ? <ChannelIcon channel={item.channel} className="size-4 shrink-0" /> : null}
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* The closing call to action and the footer are one block: a blue mesh-gradient stage with the
   ask on it and a white card of links set into the bottom. This is the only
   closing CTA on the site, so pages do not carry their own. */
export default function Footer() {
  return (
    <footer className="mt-6 sm:mt-10">
      <div className="relative isolate overflow-hidden bg-[#136cfc]">
        <StagePattern kind="circles" tone="blue" />
        <div className="relative mx-auto w-full max-w-[1800px] p-3 pt-14 sm:p-8 sm:pt-20 lg:p-12 lg:pt-24">
          <div className="px-2 sm:px-0">
            <h2 className="max-w-[760px] text-balance font-display text-[38px] [font-weight:400] leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px]">
              Bring every conversation into one place.
            </h2>
            <p className="mt-5 max-w-[520px] text-[16.5px] leading-[1.6] text-white/80 sm:text-[17px]">
              Connect your channels, import your contacts and let the AI handle the first reply. No per-seat fees.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PillButton href={SIGN_UP_URL} size="lg" variant="light">
                Get started free
              </PillButton>
              <TextLink href="/pricing" tone="light">
                See pricing
              </TextLink>
            </div>
          </div>

          <div className="mt-16 rounded-[16px] bg-white sm:mt-24">
            <div className="grid grid-cols-1 gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
              <div className="flex flex-col lg:col-span-4">
                <a href="/" className="inline-flex items-center gap-2.5 text-ink">
                  <LogoMark className="h-7 w-auto" />
                  <span className="font-display text-[22px] font-medium tracking-tight">SpeedIQ</span>
                </a>
                <p className="mt-10 max-w-[18ch] font-display text-[28px] [font-weight:400] leading-[1.15] tracking-[-0.025em] text-ink sm:text-[32px]">
                  One inbox for every customer conversation.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <PillButton href="mailto:hello@speediq.ai" size="md" variant="primary">
                    Contact us
                  </PillButton>
                  <a href="mailto:hello@speediq.ai" className="text-[14px] text-muted transition-colors hover:text-ink">
                    hello@speediq.ai
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
                {featureGroups.map((group) => (
                  <Column key={group.label} title={group.label} items={group.items.map((i) => ({ name: i.name, href: i.href, channel: i.channel }))} />
                ))}
                <Column title="Company" items={company} />
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#eef0f3] px-6 py-6 sm:flex-row sm:items-center sm:px-10 lg:px-14">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-body">
                {legal.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-ink">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-[13.5px] text-body">© {new Date().getFullYear()} SpeedIQ Inc. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
