import { CHANNEL_LABEL, ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";
import { VCard } from "./vkit";

/* Analytics: one white card with a plain horizontal bar chart of conversations by channel. The top bar is
   the strong blue, the rest are lighter tints. Made-up numbers; they add up to the total. */

const ROWS: { id: ChannelKey; value: number; color: string }[] = [
  { id: "whatsapp", value: 642, color: "#1d6bd8" },
  { id: "email", value: 318, color: "#6a9fe8" },
  { id: "sms", value: 164, color: "#94b9ee" },
  { id: "voice", value: 97, color: "#b8d1f5" },
  { id: "instagram", value: 63, color: "#d3e2f8" },
];

const TOTAL = ROWS.reduce((n, r) => n + r.value, 0); // 1,284
const BAR_X = 178;
const BAR_MAX = 330; // the longest bar, in px
const SCALE = BAR_MAX / ROWS[0].value;
const ROW_TOP = 152;
const PITCH = 64;
const BAR_H = 34;

export function ChannelScoreboard() {
  return (
    <div className="absolute inset-0">
      <VCard style={{ left: 24, top: 40, width: 592, height: 480 }} radius={28}>
        {/* title and the total */}
        <div className="absolute" style={{ left: 32, top: 34 }}>
          <div className="text-[18px] font-semibold leading-[1.25] text-[#18181b]">Conversations by channel</div>
          <div className="mt-1 text-[14px] leading-[1.25] text-[#71717a]">Last 30 days</div>
        </div>
        <div className="absolute text-right" style={{ right: 32, top: 30 }}>
          <div className="text-[32px] font-semibold leading-none text-[#18181b]" style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em" }}>
            {TOTAL.toLocaleString("en-US")}
          </div>
          <div className="mt-1.5 text-[13.5px] leading-none text-[#71717a]">in total</div>
        </div>

        {/* bars */}
        {ROWS.map((r, i) => {
          const top = ROW_TOP + i * PITCH;
          const w = Math.round(r.value * SCALE);
          return (
            <div key={r.id}>
              <div className="absolute flex items-center gap-2.5" style={{ left: 32, top, height: BAR_H }}>
                <ChannelIcon channel={r.id} size={20} />
                <span className="text-[16px] text-[#52525b]">{CHANNEL_LABEL[r.id]}</span>
              </div>
              <div className="absolute" style={{ left: BAR_X, top, width: w, height: BAR_H, borderRadius: 11, background: r.color }} />
              <div className="absolute flex items-center text-[16px] font-semibold text-[#18181b]" style={{ left: BAR_X + w + 12, top, height: BAR_H, fontVariantNumeric: "tabular-nums" }}>
                {r.value}
              </div>
            </div>
          );
        })}
      </VCard>
    </div>
  );
}
