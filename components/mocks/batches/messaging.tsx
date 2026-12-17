import { EmailCampaignScreen } from "../screens/EmailCampaign";
import { EmailCampaignsScreen } from "../screens/EmailCampaigns";
import { SmsCampaignScreen } from "../screens/SmsCampaign";
import { SmsCampaignsScreen } from "../screens/SmsCampaigns";
import { WhatsAppCampaignScreen } from "../screens/WhatsAppCampaign";
import { WhatsAppTemplatesScreen } from "../screens/WhatsAppTemplates";
import type { MockEntry } from "../types";

/* WhatsApp broadcast, templates, email and SMS campaigns. Add each screen as a file in ../screens and register it here under the
   path of the screenshot it replaces, e.g. "/product/lead.png". */
export const MESSAGING_MOCKS: Record<string, MockEntry> = {
  "/product/campaigns.png": {
    Component: WhatsAppCampaignScreen,
    label: "A WhatsApp broadcast campaign with its delivery numbers and every recipient's status: read, delivered, sent or failed with the reason",
    zoom: 1.35,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/whatsapp-templates.png": {
    Component: WhatsAppTemplatesScreen,
    label: "The WhatsApp templates list with approved, pending and rejected statuses, categories and message text",
    zoom: 1.4,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/email-campaign.png": {
    Component: EmailCampaignScreen,
    label: "One email campaign's results: sent, delivered, opened, clicked and bounced counts, with each recipient's engagement",
    zoom: 1.3,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/email-campaigns.png": {
    Component: EmailCampaignsScreen,
    label: "The email campaigns list with status, recipients, sent, failed and pending counts for each campaign",
    zoom: 1.3,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/sms-campaign.png": {
    Component: SmsCampaignScreen,
    label: "One SMS campaign with its counts and each recipient's delivery state, including undelivered with the reason",
    zoom: 1.3,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/sms-campaigns.png": {
    Component: SmsCampaignsScreen,
    label: "The SMS campaigns list with status, recipients, sent, pending and failed counts",
    zoom: 1.3,
    start: { x: 0.14, y: 0.056 },
  },
};
