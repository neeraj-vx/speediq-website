import { InstagramDm } from "../visuals/InstagramDm";
import { SmsBroadcast } from "../visuals/SmsBroadcast";
import { SmsReply } from "../visuals/SmsReply";
import { WhatsAppBroadcast } from "../visuals/WhatsAppBroadcast";
import { WhatsAppHandoff } from "../visuals/WhatsAppHandoff";
import type { MockEntry } from "../types";

/* phone and broadcast illustrations. Each one is a file in ../visuals, registered here as "visual:<name>" with kind: "visual". */
export const VISUALS_PHONES: Record<string, MockEntry> = {
  "visual:whatsapp-handoff": { kind: "visual", Component: WhatsAppHandoff, label: "A phone showing a WhatsApp chat where the AI answers a customer whose AC stopped cooling and offers a 2 to 4 pm visit, beside the same conversation in the inbox assigned to a teammate called Maya" },
  "visual:sms-reply": { kind: "visual", Component: SmsReply, label: "A phone showing a text thread where a customer replies asking to move an appointment to Friday, beside that reply as a conversation in the inbox with an SMS label" },
  "visual:instagram-dm": { kind: "visual", Component: InstagramDm, label: "A phone showing an Instagram direct message thread where a customer sends a photo of a leaking sink, beside the new lead it created in SpeedIQ" },
  "visual:whatsapp-broadcast": { kind: "visual", Component: WhatsAppBroadcast, label: "A phone showing an approved WhatsApp template message with two quick-reply buttons, beside delivery numbers of 240 sent, 232 delivered and 171 read" },
  "visual:sms-broadcast": { kind: "visual", Component: SmsBroadcast, label: "A phone showing a promotional text message from the business, beside send results of 320 recipients, 314 delivered and 6 failed" },
};
