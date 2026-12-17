import { AnalyticsOverviewScreen } from "../screens/AnalyticsOverview";
import { BillingCreditsScreen } from "../screens/BillingCredits";
import { CallHistoryScreen } from "../screens/CallHistory";
import { EmailSequenceScreen } from "../screens/EmailSequence";
import { ProspectingScanScreen } from "../screens/ProspectingScan";
import { TeamMembersScreen } from "../screens/TeamMembers";
import type { MockEntry } from "../types";

/* calls, analytics, sequences, prospecting, billing, team. Each screen is a file in ../screens,
   registered here under the path of the screenshot it replaces.

   Crops: a split-section window is about 1.37 wide to 1 high, so at zoom Z it shows 1600/Z x 1166/Z
   of the 1600 x 1000 canvas. Page content sits between x = 264 and x = 1560, so these start just
   inside the left edge and keep the right-hand columns (outcome pills, status, buttons) in view. */
export const OPS_MOCKS: Record<string, MockEntry> = {
  "/product/calls.png": {
    Component: CallHistoryScreen,
    label: "Call history listing phone and WhatsApp calls with their direction, duration and outcome, one AI-handled call open with its recording and transcript",
    zoom: 1.3,
    start: { x: 0.16, y: 0.056 },
  },
  "/product/analytics.png": {
    Component: AnalyticsOverviewScreen,
    label: "The analytics dashboard: totals, revenue by month and by source, messages sent per day by channel and delivery for WhatsApp, email and SMS",
    zoom: 1.3,
    start: { x: 0.16, y: 0.056 },
  },
  "/product/sequences.png": {
    Component: EmailSequenceScreen,
    label: "An email sequence in the builder: enrollment counts, exit conditions and timed steps with their wait times and messages",
    zoom: 1.6,
    start: { x: 0.255, y: 0.056 },
  },
  "/product/prospecting.png": {
    Component: ProspectingScanScreen,
    label: "A finished Google Maps prospecting scan for plumbers, listing each business with phone, email, website, address and import status, with rows ticked for import",
    zoom: 1.3,
    start: { x: 0.16, y: 0.056 },
  },
  "/product/billing.png": {
    Component: BillingCreditsScreen,
    label: "Billing: the Business plan, separate credit buckets for email, SMS, AI and voice, and the note that WhatsApp and social messages use no credits",
    zoom: 1.5,
    start: { x: 0.16, y: 0.07 },
  },
  "/product/team.png": {
    Component: TeamMembersScreen,
    label: "The Team page: an invite form with its role list open (including the masked agent role), the members with their roles, and pending invites",
    zoom: 1.3,
    start: { x: 0.16, y: 0.056 },
  },
};
