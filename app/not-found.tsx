import type { Metadata } from "next";

import { PageHero } from "@/components/site/blocks";

// Gets the "| SpeedIQ" suffix from the layout's title template. Next sends the
// 404 status and a noindex tag with it.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="pb-24 sm:pb-32">
      <PageHero
        title="That page isn't here."
        lede="The link may be old or mistyped. Head back to the home page, or browse the product and pricing pages from the menu."
        primary={{ label: "Back to home", href: "/" }}
        secondary={{ label: "Browse features", href: "/features" }}
      />
    </main>
  );
}
