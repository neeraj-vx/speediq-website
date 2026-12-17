import { CRM_MOCKS } from "./batches/crm";
import { ENGAGE_MOCKS } from "./batches/engage";
import { MESSAGING_MOCKS } from "./batches/messaging";
import { OPS_MOCKS } from "./batches/ops";
import { VISUAL_MOCKS } from "./batches/visuals";
import { VISUALS_GROWTH } from "./batches/visuals-growth";
import { VISUALS_PHONES } from "./batches/visuals-phones";
import { VISUALS_RUN } from "./batches/visuals-run";
import { AiConversationsScreen } from "./screens/AiConversations";
import { InboxScreen } from "./screens/Inbox";
import { LeadsScreen } from "./screens/Leads";
import { WorkflowScreen } from "./screens/Workflow";
import type { MockEntry } from "./types";

export type { MockEntry } from "./types";

/* Product mockups, keyed by the screenshot they replace. Anywhere the site names a screenshot
   (`/product/inbox.png`), it draws the matching mock instead. A screenshot with no entry here
   still renders as the image, so screens can be moved over one at a time.

   The four home-hero screens live here; the rest are in batches/ (one file per area, so they can
   be worked on separately). Every mock is laid out at 1600 x 1000 and scaled by MockScreen. */

const CROP = { zoom: 1.5, start: { x: 0.14, y: 0.056 } } as const;

const CORE_MOCKS: Record<string, MockEntry> = {
  "/product/inbox.png": { Component: InboxScreen, label: "The SpeedIQ inbox with an email conversation, an AI reply and the contact panel", ...CROP },
  "/product/ai-conversations.png": { Component: AiConversationsScreen, label: "AI Conversations showing the replies the assistant sent and one waiting for review", ...CROP },
  "/product/pipeline.png": { Component: LeadsScreen, label: "A sales pipeline board with leads grouped by stage and deal value", ...CROP },
  "/product/workflow.png": { Component: WorkflowScreen, label: "The visual workflow builder with a trigger, a WhatsApp message and a yes/no branch", ...CROP },
};

export const MOCKS: Record<string, MockEntry> = {
  ...CORE_MOCKS,
  ...MESSAGING_MOCKS,
  ...CRM_MOCKS,
  ...ENGAGE_MOCKS,
  ...OPS_MOCKS,
  ...VISUAL_MOCKS,
  ...VISUALS_PHONES,
  ...VISUALS_GROWTH,
  ...VISUALS_RUN,
};

export function getMock(src: string): MockEntry | undefined {
  return MOCKS[src];
}
