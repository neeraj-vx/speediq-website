import { BookingReminders } from "../visuals/BookingReminders";
import { ChatWidget } from "../visuals/ChatWidget";
import { CreditBuckets } from "../visuals/CreditBuckets";
import { EmailSegment } from "../visuals/EmailSegment";
import { LeadSources } from "../visuals/LeadSources";
import type { MockEntry } from "../types";

/* chat widget, lead sources, email segment, credits and booking reminders. Each one is a file in ../visuals, registered here as "visual:<name>" with kind: "visual". */
export const VISUALS_GROWTH: Record<string, MockEntry> = {
  "visual:chat-widget": {
    kind: "visual",
    Component: ChatWidget,
    label: "A website with the live chat widget open: a visitor asks for a visit today, the AI assistant answers and offers two buttons, Book a visit and Get a quote",
  },
  "visual:lead-sources": {
    kind: "visual",
    Component: LeadSources,
    label: "Leads from a Facebook lead ad, Instagram, Google Ads and a web form all flow into one new lead card, which then moves to the New pipeline stage",
  },
  "visual:email-segment": {
    kind: "visual",
    Component: EmailSegment,
    label: "An audience of 214 maintenance plan customers, filtered by tag and last service date, with the spring tune-up email that will be sent to them",
  },
  "visual:credit-buckets": {
    kind: "visual",
    Component: CreditBuckets,
    label: "Separate credit buckets for email, SMS, voice and AI shown as bars, and a separate panel showing WhatsApp, Instagram and Facebook use no credits",
  },
  "visual:booking-reminders": {
    kind: "visual",
    Component: BookingReminders,
    label: "A timeline of what happens after a booking: a confirmation with a calendar invite, reminders, reschedule or cancel by the invitee and a pipeline that stays in sync, next to a reminder notification on a phone",
  },
};
