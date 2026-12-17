import { AutomationRecipe } from "../visuals/AutomationRecipe";
import { CallCard } from "../visuals/CallCard";
import { ChannelScoreboard } from "../visuals/ChannelScoreboard";
import { MaskedContact } from "../visuals/MaskedContact";
import { Routing } from "../visuals/Routing";
import type { MockEntry } from "../types";

/* call card, automation recipe, routing, scoreboard and masked contact. Each one is a file in ../visuals, registered here as "visual:<name>" with kind: "visual". */
export const VISUALS_RUN: Record<string, MockEntry> = {
  "visual:call-card": {
    kind: "visual",
    Component: CallCard,
    label: "A lead record with Call and WhatsApp buttons, and beside it a phone call card for Daniela Reyes with a running timer of 2 minutes 14 seconds and mute, keypad and end call buttons",
  },
  "visual:automation-recipe": {
    kind: "visual",
    Component: AutomationRecipe,
    label: "A four step automation joined by arrows: when a lead is created, send a WhatsApp message, wait one day, then if there is no reply send an email",
  },
  "visual:routing": {
    kind: "visual",
    Component: Routing,
    label: "A new lead passes through a round robin rule and goes to one of three reps, Maya, Raj or Sam, with Raj highlighted as the next to receive a lead",
  },
  "visual:channel-scoreboard": {
    kind: "visual",
    Component: ChannelScoreboard,
    label: "A bar chart of 1,284 conversations in 30 days by channel: WhatsApp 642, Email 318, SMS 164, Voice 97 and Instagram 63",
  },
  "visual:masked-contact": {
    kind: "visual",
    Component: MaskedContact,
    label: "The same contact shown twice: the owner sees the name, phone number and email, while the masked agent role sees only a coded contact ID and hidden details",
  },
};
