/* The header mega menus, laid out as a full-width panel under the header: grouped sections on the left
   (a small mono label over a hairline, then a three-column grid of icon, name and one line), and a grey
   sidebar on the right with one featured item and a few quick links. The Navbar owns open/close state, the
   panel's position and its fade; these components render the contents, and every row carries its own
   entrance (see .mega-item in globals.css). `onNavigate` lets the Navbar close the menu on click. */

import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { ChannelIcon } from "@/components/channels/channel-icon";
import {
  featureGroups,
  resourceItems,
  type MegaItem,
} from "@/components/landing/nav-data";
import { LOGIN_URL, SIGN_UP_URL } from "@/lib/landing/links";

/* The panel spans the viewport, but its contents line up with the site container (1360px, 2rem gutters):
   the left block starts where the logo does, and the grey sidebar runs on to the right edge of the screen
   while its text stops where the container does. */
const EDGE = "max(2rem, calc((100vw - 1360px) / 2 + 2rem))";
const GRID: CSSProperties = { gridTemplateColumns: "minmax(0, 1fr) minmax(340px, calc(400px + max(0px, (100vw - 1360px) / 2)))" };
const LEFT: CSSProperties = { paddingLeft: EDGE, paddingRight: "3rem" };
const RIGHT: CSSProperties = { paddingLeft: "2.25rem", paddingRight: EDGE };

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

function Label({ children, i, rule = false }: { children: ReactNode; i: number; rule?: boolean }) {
  return (
    <p
      className={`mega-item font-mono text-[11px] uppercase tracking-[0.1em] text-muted ${rule ? "border-b border-mist-line pb-3" : ""}`}
      style={idx(i)}
    >
      {children}
    </p>
  );
}

function Item({ item, i, onNavigate }: { item: MegaItem; i: number; onNavigate?: () => void }) {
  const { name, href, blurb, icon: Icon } = item;
  return (
    <a href={href} onClick={onNavigate} className="mega-item group/link flex items-start gap-3 py-1" style={idx(i)}>
      <Icon className="mt-[3px] h-[18px] w-[18px] shrink-0 text-ink transition-transform duration-200 group-hover/link:scale-110 group-hover/link:text-accent" />
      <span className="min-w-0">
        <span className="block text-[15px] font-medium leading-[1.25] text-ink transition-colors duration-200 group-hover/link:text-accent">{name}</span>
        <span className="block text-[13px] leading-[1.4] text-muted">{blurb}</span>
      </span>
    </a>
  );
}

/** A quick link on the sidebar: hairline above, name left, arrow right. */
function SideLink({ href, children, i, external = false, onNavigate }: { href: string; children: ReactNode; i: number; external?: boolean; onNavigate?: () => void }) {
  return (
    <a
      href={href}
      onClick={onNavigate}
      className="mega-item group/side flex items-center justify-between border-t border-mist-line py-3.5 text-[15px] font-medium text-ink transition-colors duration-200 hover:text-accent"
      style={idx(i)}
    >
      {children}
      <ArrowMini className={`h-3.5 w-3.5 shrink-0 text-faint transition-all duration-200 group-hover/side:text-accent ${external ? "group-hover/side:-translate-y-0.5 group-hover/side:translate-x-0.5" : "group-hover/side:translate-x-0.5"}`} up={external} />
    </a>
  );
}

/** The featured row at the top of the sidebar: a small blue tile with a window peeking in, then a title and a line. */
function Featured({ href, title, body, shot, i, onNavigate }: { href: string; title: string; body: string; shot: string; i: number; onNavigate?: () => void }) {
  return (
    <a href={href} onClick={onNavigate} className="mega-item group/feat flex items-start gap-4 pb-5" style={idx(i)}>
      <span className="relative h-[78px] w-[98px] shrink-0 overflow-hidden rounded-[8px] bg-[#136cfc]">
        <Image
          src={shot}
          alt=""
          width={2880}
          height={1800}
          sizes="260px"
          className="absolute left-[14px] top-[14px] h-auto w-[250px] max-w-none rounded-tl-[5px] transition-transform duration-500 ease-out group-hover/feat:-translate-x-1 group-hover/feat:-translate-y-1"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-medium leading-[1.25] text-ink transition-colors duration-200 group-hover/feat:text-accent">{title}</span>
        <span className="block text-[13px] leading-[1.4] text-muted">{body}</span>
      </span>
    </a>
  );
}

/* ---------------- Features ---------------- */

export function FeaturesMenu({ onNavigate }: { onNavigate?: () => void }) {
  let n = 0;
  return (
    <div className="grid" style={GRID}>
      <div className="space-y-9 pb-10 pt-9" style={LEFT}>
        {featureGroups.map((group) => (
          <section key={group.label}>
            <Label i={n++} rule>
              {group.label}
            </Label>
            <div className="mt-4 grid grid-cols-3 gap-x-8 gap-y-5">
              {group.items.map((item) => (
                <Item key={item.name} item={item} i={n++} onNavigate={onNavigate} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <aside className="bg-[#f6f7f9] pb-10 pt-9" style={RIGHT}>
        <Label i={1}>Product tour</Label>
        <div className="mt-5">
          <Featured
            href="/product"
            title="Take the product tour"
            body="The inbox, CRM, AI and workflows, working together in one workspace."
            shot="/product/inbox.png"
            i={2}
            onNavigate={onNavigate}
          />
          <SideLink href="/use-cases" i={3} onNavigate={onNavigate}>Use cases</SideLink>
          <SideLink href="/compare" i={4} onNavigate={onNavigate}>Compare</SideLink>
          <SideLink href="/pricing" i={5} onNavigate={onNavigate}>Pricing</SideLink>
          <SideLink href="/features" i={6} onNavigate={onNavigate}>See every feature</SideLink>
        </div>

        <div className="mt-9">
          <Label i={7}>Get started</Label>
          <div className="mt-3">
            <SideLink href={SIGN_UP_URL} i={8} external onNavigate={onNavigate}>Start free</SideLink>
            <SideLink href={LOGIN_URL} i={9} external onNavigate={onNavigate}>Log in</SideLink>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Resources ---------------- */

const byName = (name: string) => resourceItems.find((r) => r.name === name) as MegaItem;

export function ResourcesMenu({ onNavigate }: { onNavigate?: () => void }) {
  const learn = ["Docs", "Use cases", "Compare"].map(byName);
  const company = ["Why us", "About"].map(byName);
  let n = 0;
  return (
    <div className="grid" style={GRID}>
      <div className="space-y-9 pb-10 pt-9" style={LEFT}>
        <section>
          <Label i={n++} rule>
            Learn
          </Label>
          <div className="mt-4 grid grid-cols-3 gap-x-8 gap-y-5">
            {learn.map((item) => (
              <Item key={item.name} item={item} i={n++} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
        <section>
          <Label i={n++} rule>
            Company
          </Label>
          <div className="mt-4 grid grid-cols-3 gap-x-8 gap-y-5">
            {company.map((item) => (
              <Item key={item.name} item={item} i={n++} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      </div>

      <aside className="bg-[#f6f7f9] pb-10 pt-9" style={RIGHT}>
        <Label i={1}>Documentation</Label>
        <div className="mt-5">
          <Featured
            href="/docs/overview"
            title="Start with the overview"
            body="How projects, channels and the inbox fit together."
            shot="/product/workflow.png"
            i={2}
            onNavigate={onNavigate}
          />
          <SideLink href="/docs/inbox" i={3} onNavigate={onNavigate}>The inbox</SideLink>
          <SideLink href="/docs/whatsapp" i={4} onNavigate={onNavigate}>
              <span className="flex items-center gap-2.5">
                <ChannelIcon channel="whatsapp" className="size-[18px] shrink-0" />
                WhatsApp
              </span>
            </SideLink>
          <SideLink href="/docs/projects" i={5} onNavigate={onNavigate}>Projects</SideLink>
          <SideLink href="/docs" i={6} onNavigate={onNavigate}>All documentation</SideLink>
        </div>

        <div className="mt-9">
          <Label i={7}>Get help</Label>
          <div className="mt-3">
            <SideLink href="mailto:hello@speediq.ai" i={8} external onNavigate={onNavigate}>Email us</SideLink>
          </div>
        </div>
      </aside>
    </div>
  );
}

function ArrowMini({ className, up = false }: { className?: string; up?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      {up ? (
        <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
