import { ChannelIcon, GoogleIcon } from "@/components/channels/channel-icon";

import { MIcon } from "../icons";
import { VCard } from "./vkit";

/* Analytics: where the pipeline comes from. One flat card with a ranked bar per lead source. The values
   are the open pipeline of the demo board (components/mocks/screens/Leads.tsx) summed by source, so they
   add up to the same $46,657. */

const SOURCES: [string, number, string][] = [
  ["Google Ads", 10500, "$10,500"],
  ["Meta Ads", 8200, "$8,200"],
  ["Referral", 7900, "$7,900"],
  ["Email", 7199, "$7,199"],
  ["Website form", 4800, "$4,800"],
  ["Instagram", 4770, "$4,770"],
];

/** The mark beside a source: the channel's own icon where the source is a channel, a plain glyph where it is not. */
function SourceMark({ name }: { name: string }) {
  switch (name) {
    case "Google Ads":
      return <GoogleIcon size={16} />;
    case "Meta Ads":
      return <ChannelIcon channel="facebook" size={16} />;
    case "Email":
      return <ChannelIcon channel="email" size={16} />;
    case "Instagram":
      return <ChannelIcon channel="instagram" size={16} />;
    case "Referral":
      return <MIcon name="users" size={16} className="text-[#71717a]" />;
    default:
      return <MIcon name="globe" size={16} className="text-[#71717a]" />;
  }
}

export function SourceRevenue() {
  const max = SOURCES[0][1];
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 40, top: 70, width: 560, height: 420 }} radius={22}>
        <div className="flex items-end justify-between px-8 pt-8">
          <div>
            <div className="text-[13px] text-[#71717a]">Pipeline value by source</div>
            <div className="mt-1 text-[34px] font-semibold leading-none text-[#18181b]" style={{ letterSpacing: "-0.03em" }}>
              $46,657
            </div>
          </div>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-[12.5px] font-medium text-zinc-600">Last 30 days</span>
        </div>

        <div className="mt-7 flex flex-col gap-[14px] px-8">
          {SOURCES.map(([name, value, label], i) => (
            <div key={name} className="flex items-center gap-4">
              <span className="flex w-[124px] shrink-0 items-center gap-2 text-[13.5px] text-[#52525b]">
                <span className="flex w-4 shrink-0 justify-center"><SourceMark name={name} /></span>
                {name}
              </span>
              <div className="relative h-[22px] flex-1 rounded-full bg-[#f1f3f6]">
                <div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ width: `${(value / max) * 100}%`, background: i === 0 ? "#0526d9" : "#9db6f0" }}
                />
              </div>
              <span className="w-[64px] shrink-0 text-right text-[13.5px] font-medium tabular-nums text-[#18181b]">{label}</span>
            </div>
          ))}
        </div>
      </VCard>
    </div>
  );
}
