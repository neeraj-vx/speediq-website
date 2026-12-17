import { ChannelIcon, type ChannelKey } from "@/components/channels/channel-icon";

/* Channel logos for the home page. Every channel is drawn by the one shared set in
   components/channels/channel-icon (solid marks, colour baked in). The only mark that
   is not a channel is Google Ads, a lead source, which keeps its own blue logo. */

export type ChannelId = "whatsapp" | "instagram" | "facebook" | "chat" | "email" | "sms" | "voice" | "googleads";

const GOOGLE_ADS_PATH =
  "M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z";

/** The home page's ids for a channel, as the shared set's keys. */
const CHANNEL_OF: Record<Exclude<ChannelId, "googleads">, ChannelKey> = {
  whatsapp: "whatsapp",
  instagram: "instagram",
  facebook: "facebook",
  chat: "webchat",
  email: "email",
  sms: "sms",
  voice: "voice",
};

export function ChannelLogo({ id, className = "h-[26px] w-[26px]" }: { id: ChannelId; className?: string }) {
  if (id === "googleads") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#4285F4" d={GOOGLE_ADS_PATH} />
      </svg>
    );
  }
  return <ChannelIcon channel={CHANNEL_OF[id]} className={className} />;
}
