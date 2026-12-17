import type { Metadata } from "next";

import { HeroLight } from "@/components/home/HeroLight";
import { HeroSky } from "@/components/home/HeroSky";
import {
  Channels,
  Control,
  Everything,
  Faq,
  Glance,
  StepsBand,
  Ticker,
  UseCases,
  Workspace,
  type WorkspaceItem,
} from "@/components/home/HomeSections";
import type { UseCaseItem } from "@/components/home/UseCaseTabs";
import { JsonLd } from "@/components/site/JsonLd";
import { HOME_HERO_STYLE, SITE_URL } from "@/lib/landing/site";
import { PRICING } from "@/lib/pricing/data";

/* Home: quiet, product-first. One job per section, in this order:

     hero            what it is
     ticker          what is in the box, as a slow strip of tags
     channels        where the conversations come from
     workspace       the five big things you do in it (stacked cards)
     everything      the breadth around it (a hairline grid)
     steps           how you start
     use cases       who it is for
     at a glance     four plain facts as tiles
     control         how a team stays in control
     faq, closing

   Every claim is taken from the site's own pages (features, pricing, use cases,
   compare, why us). Nothing claims customers, reviews or results we cannot back up,
   and plan details come straight from content/pricing.json. */

const workspace: WorkspaceItem[] = [
  {
    title: "Inbox & live chat",
    body: "Messages from every channel the same person uses collapse into one timeline, with assignment, private notes and canned replies. Add the chat widget to your site with one script tag and visitors land in the same queue.",
    chips: ["Assignment", "Private notes", { label: "Live chat widget", channels: ["webchat"] }],
    cta: { label: "Explore the inbox", href: "/features/inbox" },
    shot: { src: "/product/live-chat.png", alt: "Live chat widget set-up with a branded preview of the widget" },
    tone: "solidLight",
    photo: { src: "/landing/hero-phone.jpg", position: "100% 40%" },
  },
  {
    title: "AI assistant",
    body: "Give the assistant a personality and your knowledge base. On website chat, WhatsApp and social DMs it greets people by name, answers questions, captures details, books an open slot and hands off to your team when a human should take over.",
    chips: ["Auto-send or review", "Books appointments", "Every action logged"],
    cta: { label: "See AI & workflows", href: "/features/automations" },
    shot: { src: "/product/ai-conversations.png", alt: "AI Conversations showing assistant replies sent and one waiting for review" },
    tone: "solidBlue",
    zoom: 1.4,
    start: { x: 0, y: 0.04 },
  },
  {
    title: "CRM & pipelines",
    body: "Leads are created from chats, forms, bookings, ads and the map, then move through drag-and-drop pipelines with scoring, source attribution, tasks and custom fields. One record per person, every channel merged.",
    chips: ["Drag-and-drop stages", "Lead scoring", "Source attribution"],
    cta: { label: "Explore the CRM", href: "/features/crm" },
    shot: { src: "/product/pipeline.png", alt: "A sales pipeline board with leads grouped by stage and deal value" },
    tone: "solidLime",
    zoom: 1.45,
    start: { x: 0, y: 0.1 },
  },
  {
    title: "Workflows",
    body: "A visual, no-code builder: trigger on a new lead, a message, a stage change or a booking, branch on any field, then assign, tag, message, create a task, call a webhook or run AI. Sequences space the follow-up out and stop when the person replies.",
    chips: ["Triggers", "If / else branches", "Run history"],
    cta: { label: "See the builder", href: "/features/automations" },
    shot: { src: "/product/workflow.png", alt: "The visual workflow builder with a trigger, a WhatsApp message and a yes/no branch" },
    tone: "solidLight",
    photo: { src: "/landing/hero-scenic-old.jpg", position: "50% 50%" },
  },
  {
    title: "Campaigns",
    body: "Send a broadcast on WhatsApp, email or SMS to the audience you choose, schedule it and watch every recipient's delivery. Replies come back to the shared inbox, and each campaign shows the replies, leads and won deals it produced.",
    chips: [{ label: "WhatsApp, email & SMS", channels: ["whatsapp", "email", "sms"] }, "Per-recipient delivery", "Replies, leads & won deals"],
    cta: { label: "Explore campaigns", href: "/features/campaigns" },
    shot: { src: "/product/campaigns.png", alt: "A WhatsApp campaign with its delivery counts, CRM results and every recipient's status" },
    tone: "solidBlue",
  },
];

const steps = [
  { title: "Connect your channels", body: "WhatsApp through Meta's embedded signup, Instagram and Facebook, your email domain, an SMS number, and the chat widget on your site." },
  { title: "Bring in your leads", body: "Import a CSV, publish a form or booking page, sync your ad accounts, or scan the map. Every lead lands in one CRM." },
  { title: "Automate the follow-up", body: "Route new leads, let the AI answer first, run sequences, and watch delivery and revenue in one place." },
];

const useCases: UseCaseItem[] = [
  {
    id: "service",
    tone: "photo-phone",
    tab: "Service businesses",
    title: "Fill the calendar from the first message.",
    body: "Auto shops, salons, clinics, home services. Enquiries arrive on WhatsApp, the AI books the slot, the team sees the job.",
    plays: ["AI assistant on WhatsApp and website chat answers and books", "Booking page with reminders and self-serve reschedule", "Operations records for the work after the booking", "Win-back campaigns to past customers on WhatsApp, email or SMS"],
    chat: {
      workspace: "Brightwater Home Services",
      channel: "whatsapp",
      channelName: "WhatsApp",
      customer: "Hi, my AC stopped cooling this morning and it's already 90° in here. Can someone come out today?",
      reply: "Sorry to hear that. We can get a technician to you today. Is the unit running but blowing warm air, or not turning on at all?",
      outcome: "Slot held for today, 2 to 4 pm",
    },
  },
  {
    id: "agencies",
    tone: "photo-team",
    tab: "Agencies",
    title: "Every client, one login.",
    body: "Run messaging for every client from one login, with a project per brand and no per-seat fees as the team grows.",
    plays: ["A project per client with its own channels and billing", "Masked agent role so freelancers never see raw contact data", "Cross-channel reports per project", "Campaigns per client project, with delivery and replies for every send"],
    chat: {
      workspace: "Maple & Co",
      channel: "instagram",
      channelName: "Instagram · client project",
      customer: "Hi! Can I get a quote for a full kitchen renovation?",
      reply: "Happy to help. What's your postcode, and when would you like to start?",
      outcome: "Lead created in the Maple & Co project",
    },
  },
  {
    id: "realestate",
    tone: "blue",
    tab: "Real estate",
    title: "Turn every enquiry into a viewing.",
    body: "Lead ads, listing enquiries and site-visit bookings in one pipeline, with follow-up sequences that stop when the buyer replies.",
    plays: ["Facebook and Instagram lead ads straight into the CRM", "Round-robin routing to agents", "WhatsApp sequences and click-to-call from the lead", "New-listing broadcasts to a tagged buyer list on WhatsApp and email"],
    chat: {
      workspace: "Harbor Realty",
      channel: "whatsapp",
      channelName: "WhatsApp · from a lead ad",
      customer: "I saw the 2-bed on Harbor Street. Is it still available?",
      reply: "It is. Would Saturday at 11 work for a viewing?",
      outcome: "Viewing booked, Saturday 11:00",
    },
  },
  {
    id: "education",
    tone: "photo-forest",
    tab: "Education",
    title: "Answer applicants while they are still interested.",
    body: "Admissions enquiries, reminders and announcements that actually get opened, with counsellors working from one inbox.",
    plays: ["AI chat form qualifies applicants and books a counselling slot", "Email and WhatsApp campaigns to segmented audiences", "Lead scoring to prioritise follow-up", "Per-campaign replies and leads, so you see which send brought applicants in"],
    chat: {
      workspace: "Northfield Academy",
      channel: "whatsapp",
      channelName: "WhatsApp",
      customer: "What are the dates for the autumn intake?",
      reply: "Applications are open until 30 June. Want me to book a call with an admissions counsellor?",
      outcome: "Lead scored for follow-up",
    },
  },
  {
    id: "stores",
    tone: "dark",
    tab: "Online stores",
    title: "Support that replies before the cart goes cold.",
    body: "Order updates, abandoned-cart nudges and support on the channels customers already use, with the history in one place.",
    plays: ["Webhook lead source from your store", "SMS and WhatsApp template campaigns", "Support replies in the unified inbox", "Per-campaign replies, leads and pipeline value in one view"],
    chat: {
      workspace: "Lumen Home",
      channel: "chat",
      channelName: "Website chat",
      customer: "Do you deliver to Dubai?",
      reply: "Yes, we do. Delivery takes 3 to 5 working days. Want the shipping options?",
      outcome: "Answered from your knowledge base",
    },
  },
];

const faq = [
  { q: "Which channels does SpeedIQ support?", a: "WhatsApp (official Business Platform), Instagram and Facebook DMs, comments and lead ads, Google Ads lead forms, website live chat, email, SMS and voice calls, including WhatsApp calling." },
  { q: "What does the AI assistant actually do?", a: "It answers visitors and customers from your knowledge base and instructions on website chat, WhatsApp and social DMs, captures their details, books appointments against your real availability, and hands the conversation to your team when needed. Every action is logged." },
  { q: "Do I pay per user?", a: "No. Plans have a fixed monthly price with a member limit, and no per-seat charges. Usage is covered by credit buckets for email, AI, SMS and voice. WhatsApp and social DMs do not use credits." },
  { q: "How do credits work?", a: "Email, AI, SMS and voice each have their own credit bucket, and every plan includes some each month. You can top up a bucket whenever you need to, and every credit shows in a usage ledger." },
  { q: "Can I replace my CRM with SpeedIQ?", a: "For most messaging-led teams, yes. Contacts, pipelines, lead scoring, tasks, custom fields, routing and a cross-channel timeline are built in, and webhooks and CSV import bring data from anywhere else." },
  { q: "Can I keep a tool I already love?", a: "Yes. Project webhooks bring leads in from anywhere, and workflow webhook actions send data out, so SpeedIQ can sit alongside a tool you are not ready to replace." },
  { q: "How long does setup take?", a: "Connecting a channel takes minutes. WhatsApp uses Meta's embedded signup, email needs a DNS record for your domain, and the chat widget is one script tag." },
  { q: "What if I outgrow my plan?", a: "Upgrade any time from Billing; an upgrade applies immediately with the prorated difference. A downgrade applies from the next cycle." },
];

// Home sets its own canonical (the layout deliberately has none) and describes
// the product to search engines, with the real monthly plan prices.
export const metadata: Metadata = { alternates: { canonical: "/" } };

const SOFTWARE_DATA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "SpeedIQ",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "One inbox for WhatsApp, Instagram, Facebook, website chat, email, SMS and calls, with a CRM, booking, forms, campaigns and an AI assistant built in.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: PRICING.tiers.map((tier) => ({
    "@type": "Offer",
    name: `${tier.name} plan, billed monthly`,
    price: String(tier.price_usd_monthly),
    priceCurrency: "USD",
    url: `${SITE_URL}/pricing`,
  })),
};

export default function Home() {
  return (
    <main>
      <JsonLd data={SOFTWARE_DATA} />
      {HOME_HERO_STYLE === "sky" ? (
        <HeroSky shot={{ src: "/product/inbox.png", alt: "The SpeedIQ inbox with an email conversation, an AI reply and the contact panel" }} />
      ) : (
        <HeroLight />
      )}
      <Ticker />
      <Channels />
      <Workspace items={workspace} />
      <Everything />
      <StepsBand steps={steps} />
      <UseCases items={useCases} />
      <Glance />
      <Control />
      <Faq items={faq} />
    </main>
  );
}
