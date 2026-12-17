import { SITE_URL } from "@/lib/landing/site";

/* Structured data (schema.org JSON-LD) for search engines. Server-rendered into the
   page; `<` is escaped so page text can never close the script tag early. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Breadcrumb trail for a page. `path` is the site-relative URL ("" is the home page). */
export function breadcrumbList(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
