"use client";

import { useEffect, useRef, useState } from "react";

import { usePathname } from "next/navigation";

import { FeaturesMenu, ResourcesMenu } from "@/components/landing/MegaMenu";
import { featureGroups, resourceItems } from "@/components/landing/nav-data";
import { LOGIN_URL, SIGN_UP_URL } from "@/lib/landing/links";
import { HOME_HERO_STYLE } from "@/lib/landing/site";

import { Icon, LogoMark } from "./icons";
import { PillButton } from "./pills";
import { Container } from "./primitives";

/* Site-wide sticky header. Desktop: logo, Product, two hover mega menus
   (Features, Resources), Pricing, Docs, then Log in / Get started. Mobile: a
   full-screen sheet with the same groups as accordions. No session: the CTAs
   always lead to the app. */

type MenuId = "features" | "resources";

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  // The panel stays mounted so it can fade out; this keeps showing the last menu while it does.
  const [shownMenu, setShownMenu] = useState<MenuId>("features");
  const [scrolled, setScrolled] = useState(false);
  // The highlight pill that glides to whichever top-level link the pointer is on.
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number }>({ left: 0, width: 0 });
  const [pillOn, setPillOn] = useState(false);
  const track = (el: HTMLElement) => {
    const nav = navRef.current;
    if (!nav) return;
    const n = nav.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setPill({ left: r.left - n.left, width: r.width });
    setPillOn(true);
  };
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);
  const featuresActive = isActive("/features");
  const resourcesActive = ["/use-cases", "/compare", "/why-us", "/about"].some(isActive);
  // With the sky hero the header floats over the blue: white type until the
  // page scrolls, then it becomes the usual white bar. (See HOME_HERO_STYLE.)
  const overHero = HOME_HERO_STYLE === "sky" && pathname === "/" && !scrolled;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openNow = (id: MenuId) => {
    cancelClose();
    setShownMenu(id);
    setOpenMenu(id);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };
  const closeNow = () => {
    cancelClose();
    setOpenMenu(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNow();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openMenu]);

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close everything on navigation.
  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const link = (active: boolean) =>
    `relative z-10 inline-flex h-9 items-center gap-1 rounded-lg px-3 text-[14.5px] font-medium transition-colors ${
      overHero ? (active ? "text-white" : "text-white/80 hover:text-white") : active ? "text-ink" : "text-body hover:text-ink"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${
          scrolled ? "border-mist-line bg-white/90 backdrop-blur-md" : overHero ? "border-transparent bg-transparent" : "border-mist-line bg-transparent"
        }`}
      >
        <Container>
          <div className="relative flex h-16 items-center justify-between">
            <a href="/" className={`inline-flex items-center gap-2.5 transition-colors ${overHero ? "text-white" : "text-ink"}`}>
              <LogoMark className="h-6 w-auto" />
              <span className="font-display text-[19px] font-semibold tracking-tight">SpeedIQ</span>
            </a>

            <nav
              ref={navRef}
              onMouseLeave={() => setPillOn(false)}
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
              aria-label="Main"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-lg transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  overHero ? "bg-white/15" : "bg-mist"
                } ${pillOn ? "opacity-100" : "opacity-0"}`}
                style={{ left: pill.left, width: pill.width }}
              />
              <a href="/product" onMouseEnter={(e) => { closeNow(); track(e.currentTarget); }} className={link(isActive("/product"))}>
                Product
              </a>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === "features"}
                onMouseEnter={(e) => { openNow("features"); track(e.currentTarget); }}
                onMouseLeave={scheduleClose}
                onClick={() => { setShownMenu("features"); setOpenMenu((v) => (v === "features" ? null : "features")); }}
                className={link(featuresActive || openMenu === "features")}
              >
                Features
                <Chevron open={openMenu === "features"} />
              </button>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === "resources"}
                onMouseEnter={(e) => { openNow("resources"); track(e.currentTarget); }}
                onMouseLeave={scheduleClose}
                onClick={() => { setShownMenu("resources"); setOpenMenu((v) => (v === "resources" ? null : "resources")); }}
                className={link(resourcesActive || openMenu === "resources")}
              >
                Resources
                <Chevron open={openMenu === "resources"} />
              </button>
              <a href="/pricing" onMouseEnter={(e) => { closeNow(); track(e.currentTarget); }} className={link(isActive("/pricing"))}>
                Pricing
              </a>
              <a href="/docs" onMouseEnter={(e) => { closeNow(); track(e.currentTarget); }} className={link(isActive("/docs"))}>
                Docs
              </a>
            </nav>

            <div className="flex items-center gap-2">
              {overHero ? (
                <a href={LOGIN_URL} className="hidden h-9 items-center px-3 text-[14.5px] font-medium text-white/90 transition-colors hover:text-white lg:inline-flex">
                  Log in
                </a>
              ) : (
                <div className="hidden lg:block">
                  <PillButton href={LOGIN_URL} size="sm" variant="light" icon={false}>
                    Log in
                  </PillButton>
                </div>
              )}
              <div className="hidden lg:block">
                <PillButton href={SIGN_UP_URL} size="sm" variant={overHero ? "light" : "primary"} icon={false}>
                  Get started
                </PillButton>
              </div>
              <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
                  overHero ? "border-white/40 text-white" : "border-line text-ink"
                }`}
              >
                {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </Container>

        {/* The panel runs the full width of the page, flush under the header. It stays in the page and is
            shown or hidden with a fade and a short slide, so it animates out as well as in. Moving between
            Features and Resources swaps the contents, which come in row by row. Closed, it is invisible and
            cannot be tabbed into. */}
        <div
          aria-hidden={!openMenu}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          className={`absolute left-0 right-0 top-full z-50 hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-mist-line bg-white shadow-[0_32px_60px_-34px_rgba(21,38,65,0.35)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block ${
            openMenu ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
        >
          <div key={shownMenu}>
            {shownMenu === "features" ? <FeaturesMenu onNavigate={closeNow} /> : <ResourcesMenu onNavigate={closeNow} />}
          </div>
        </div>
      </header>

      {open ? (
        <div className="mega-in fixed inset-0 z-[60] flex flex-col bg-paper px-5 pb-6 pt-3 lg:hidden">
          <div className="flex h-12 items-center justify-between">
            <a href="/" className="inline-flex items-center gap-2.5 text-ink">
              <LogoMark className="h-6 w-auto" />
              <span className="font-display text-[19px] font-semibold tracking-tight">SpeedIQ</span>
            </a>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink">
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-3" aria-label="Mobile">
            <a href="/product" className="flex items-center justify-between border-b border-line py-4 font-display text-[24px] font-medium text-ink">
              Product
            </a>
            <MobileAccordion label="Features" expanded={mobileSection === "features"} onToggle={() => setMobileSection((s) => (s === "features" ? null : "features"))}>
              <div className="flex flex-col gap-5 pb-2">
                {featureGroups.map((group) => (
                  <div key={group.label}>
                    <div className="mb-1 px-2 text-[13px] font-medium text-muted">{group.label}</div>
                    {group.items.map((item) => (
                      <MobileLink key={item.name} item={item} />
                    ))}
                  </div>
                ))}
              </div>
            </MobileAccordion>
            <MobileAccordion label="Resources" expanded={mobileSection === "resources"} onToggle={() => setMobileSection((s) => (s === "resources" ? null : "resources"))}>
              <div className="pb-2">
                {resourceItems.map((item) => (
                  <MobileLink key={item.name} item={item} />
                ))}
              </div>
            </MobileAccordion>
            <a href="/pricing" className="flex items-center justify-between border-b border-line py-4 font-display text-[24px] font-medium text-ink">
              Pricing
            </a>
            <a href="/docs" className="flex items-center justify-between border-b border-line py-4 font-display text-[24px] font-medium text-ink">
              Docs
            </a>
          </nav>

          <div className="grid grid-cols-2 gap-3">
            <PillButton href={LOGIN_URL} size="lg" variant="light" icon={false} className="w-full">
              Log in
            </PillButton>
            <PillButton href={SIGN_UP_URL} size="lg" variant="primary" icon={false} className="w-full">
              Get started
            </PillButton>
          </div>
        </div>
      ) : null}
    </>
  );
}

function MobileAccordion({ label, expanded, onToggle, children }: { label: string; expanded: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={expanded} onClick={onToggle} className="flex w-full items-center justify-between py-4 text-left">
        <span className="font-display text-[24px] font-medium text-ink">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink">
          <Icon name="plus" className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`} strokeWidth={2} />
        </span>
      </button>
      {expanded ? <div className="mega-in pb-3">{children}</div> : null}
    </div>
  );
}

function MobileLink({ item }: { item: { name: string; href: string; blurb: string; color: string; icon: (p: { className?: string }) => React.ReactNode } }) {
  const { name, href, blurb, icon: ItemIcon } = item;
  return (
    <a href={href} className="flex items-center gap-3 rounded-[12px] px-2 py-2.5 transition-colors hover:bg-mist-2">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-accent">
        <ItemIcon className="h-[17px] w-[17px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-medium text-ink">{name}</span>
        <span className="block truncate text-[12.5px] text-muted">{blurb}</span>
      </span>
    </a>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
