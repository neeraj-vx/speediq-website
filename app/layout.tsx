import type { ReactNode } from "react";

import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";

import { EmbedChat } from "@/components/landing/EmbedChat";
import Footer from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import Navbar from "@/components/site/Navbar";
import { SITE_URL } from "@/lib/landing/site";

import "./globals.css";

// Body type.
// Variable (no `weight` list) so intermediate weights such as 450 and 550 render.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Fallback for the display font while Google Sans Flex loads.
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Display font: Google Sans Flex, self-hosted so it renders identically on
// every OS. Variable weight axis 300..700.
const googleSansFlex = localFont({
  src: "./fonts/google-sans-flex.woff2",
  variable: "--font-google-sans-flex",
  weight: "300 700",
  style: "normal",
  display: "swap",
  fallback: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
});

const TITLE = "SpeedIQ – One inbox for WhatsApp, social, email, SMS & calls";
const DESCRIPTION =
  "SpeedIQ puts WhatsApp, Instagram, Facebook, chat, email, SMS and calls in one inbox, with CRM, forms, booking, campaigns and an AI assistant. No per-seat fees.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | SpeedIQ",
  },
  description: DESCRIPTION,
  applicationName: "SpeedIQ",
  keywords: [
    "WhatsApp Business API",
    "unified inbox",
    "customer messaging platform",
    "live chat widget",
    "AI chat assistant",
    "CRM for messaging",
    "email marketing",
    "SMS marketing",
    "booking pages",
    "lead capture forms",
  ],
  authors: [{ name: "SpeedIQ" }],
  creator: "SpeedIQ",
  publisher: "SpeedIQ",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    siteName: "SpeedIQ",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@speediq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // No canonical here on purpose: a site-wide one would point every page that
  // forgets its own (the 404, a new page) at the home page. Each page sets its
  // own through pageMeta(), and the home page sets "/" itself.
};

// Tells Google who the site belongs to and where the logo is. The favicon comes
// from the icon files in this folder (favicon.ico, icon.png, apple-icon.png);
// the logo URL here is what search uses for the brand in results.
const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "SpeedIQ",
    url: SITE_URL,
    description: DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo-512.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "hello@speediq.ai",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "SpeedIQ",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${plusJakarta.variable} ${inter.variable} ${googleSansFlex.variable} min-h-screen antialiased`}>
        <JsonLd data={STRUCTURED_DATA} />
        <Navbar />
        {children}
        <Footer />
        <EmbedChat />
        <Analytics />
      </body>
    </html>
  );
}
