import { LeadCaptureScreen } from "../screens/LeadCapture";
import { LeadDetailScreen } from "../screens/LeadDetail";
import { LeadReportsScreen } from "../screens/LeadReports";
import { LeadRoutingScreen } from "../screens/LeadRouting";
import { LeadsListScreen } from "../screens/LeadsList";
import { OperationsRecordsScreen } from "../screens/OperationsRecords";
import type { MockEntry } from "../types";

/* lead record, leads list, reports, routing, operations, lead capture. Each screen is a file in
   ../screens, registered here under the path of the screenshot it replaces. */
export const CRM_MOCKS: Record<string, MockEntry> = {
  "/product/lead.png": {
    Component: LeadDetailScreen,
    label: "A lead record with its cross-channel timeline: WhatsApp messages, a call with its recording, an email, a booking, a note and a task, with email engagement above",
    zoom: 1.4,
    start: { x: 0.213, y: 0.3 },
  },
  "/product/leads.png": {
    Component: LeadsListScreen,
    label: "The leads list, one row per lead with stage, owner, source, campaign and value",
    zoom: 1.3,
    start: { x: 0.19, y: 0.25 },
  },
  "/product/leads-reports.png": {
    Component: LeadReportsScreen,
    label: "Lead reports: the pipeline funnel with open leads per stage, their count and value, and what has been won",
    zoom: 1.3,
    start: { x: 0.15, y: 0.056 },
  },
  "/product/lead-routing.png": {
    Component: LeadRoutingScreen,
    label: "A lead routing rule for the Sales pipeline: which leads it applies to, how they are shared by capacity and who gets them",
    zoom: 1.3,
    start: { x: 0.15, y: 0.06 },
  },
  "/product/operations.png": {
    Component: OperationsRecordsScreen,
    label: "Operations records: service jobs linked to contacts, each with its address, technician and status",
    zoom: 1.35,
    start: { x: 0.15, y: 0.058 },
  },
  "/product/social-leads.png": {
    Component: LeadCaptureScreen,
    label: "The Lead Capture page with web forms, API and webhooks, and the Facebook and Instagram and Google Ads integrations",
    zoom: 1.5,
    start: { x: 0.14, y: 0.056 },
  },
};
