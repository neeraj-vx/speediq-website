import { BookingAvailability } from "../visuals/BookingAvailability";
import { BookingCalendar } from "../visuals/BookingCalendar";
import { ChatForm } from "../visuals/ChatForm";
import { MapScan } from "../visuals/MapScan";
import { SourceRevenue } from "../visuals/SourceRevenue";
import type { MockEntry } from "../types";

/* Illustrations ("visuals") for sections where a screen of the app is the wrong picture: a map scan,
   a phone, a diagram. Keyed `visual:<name>` and used from content/features.ts via visual("name", alt).
   They are drawn at 640 x 560 straight on the stage, with no browser window. See ../visuals/vkit.tsx. */
export const VISUAL_MOCKS: Record<string, MockEntry> = {
  "visual:prospecting-map": { kind: "visual", Component: MapScan, label: "A map of Austin with a five kilometre scan radius, pins for the plumbers found and a results list with an import button" },
  "visual:source-revenue": { kind: "visual", Component: SourceRevenue, label: "A ranked bar chart of pipeline value by lead source, with Google Ads at the top" },
  "visual:booking-calendar": { kind: "visual", size: { w: 1000, h: 560 }, Component: BookingCalendar, label: "A hosted booking page: the meeting details on the left, December with the open days tinted and Wednesday the 16th picked, and the open times beside it" },
  "visual:booking-availability": { kind: "visual", size: { w: 560, h: 500 }, Component: BookingAvailability, label: "Weekly opening hours for a booking page, with Sunday off and two closed dates" },
  "visual:chat-form": { kind: "visual", size: { w: 440, h: 520 }, Component: ChatForm, label: "An AI chat form: the assistant asks what is wrong, the visitor answers and open times appear as buttons to book" },
};
