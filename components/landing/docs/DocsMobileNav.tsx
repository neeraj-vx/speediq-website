"use client";

import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

import { DocsSidebar } from "@/components/landing/docs/DocsSidebar";
import { DOC_ITEMS } from "@/components/landing/docs/nav";
import { Icon } from "@/components/site/icons";

/** The docs navigation for phones and tablets, where the sidebar is hidden: a bar that shows the current article
 *  and opens the same list. It slides open, and closes again when you pick an article. */
export function DocsMobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = DOC_ITEMS.find((d) => pathname === `/docs/${d.slug}`);

  return (
    <div className="rounded-[14px] bg-[#eef0f3]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="docs-mobile-list"
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 text-left"
      >
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">Browse docs</span>
          <span className="block truncate text-[15px] font-medium text-ink">{current ? current.title : "All guides"}</span>
        </span>
        <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-ink">
          <Icon name="plus" className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-45" : ""}`} strokeWidth={2} />
        </span>
      </button>
      <div
        id="docs-mobile-list"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="max-h-[60vh] overflow-y-auto px-2 pb-3 pt-1">
            <DocsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
