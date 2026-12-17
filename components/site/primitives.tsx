import type { ReactNode } from "react";

import { Reveal } from "@/components/home/motion";
import { StagePattern } from "@/components/home/StagePattern";

import { Icon } from "./icons";
import { PillButton } from "./pills";

/* Layout and typography primitives shared by every page. Keep these dumb:
   spacing, type scale and the accent are decided here once. Light display
   type, white page, cool grey cards, one blue accent. */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>;
}

/**
 * A page section. `white` sits straight on the page; `surface` and `ink` wrap
 * their content in a large rounded card instead of a full-bleed band, so the
 * page keeps its inset, card-on-white look.
 */
export function Section({
  children,
  id,
  tone = "white",
  className = "",
  size = "md",
}: {
  children: ReactNode;
  id?: string;
  tone?: "white" | "surface" | "ink";
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const pad = size === "sm" ? "py-10 sm:py-14" : size === "lg" ? "py-20 sm:py-28" : "py-16 sm:py-24";
  if (tone === "white") {
    return (
      <section id={id} className={`relative isolate ${pad} ${className}`}>
        <Container>{children}</Container>
      </section>
    );
  }
  const card = tone === "ink" ? "bg-[#136cfc] text-white" : "bg-[#eef0f3]";
  return (
    <section id={id} className={`relative isolate ${pad} ${className}`}>
      <Container>
        <div className={`relative isolate overflow-hidden rounded-[20px] px-5 py-10 sm:px-10 sm:py-14 ${card}`}>
          <StagePattern kind={tone === "ink" ? "circles" : "waves"} tone={tone === "ink" ? "blue" : "light"} />
          {children}
        </div>
      </Container>
    </section>
  );
}

/** The small label that used to sit above headings. Retired site-wide: it renders nothing,
 *  so existing call sites (and their props) keep working. */
export function Eyebrow(_: { children?: ReactNode; className?: string }) {
  return null;
}

/** Heading. `accent` renders the trailing words in brand blue. */
export function Heading({
  children,
  accent,
  as: Tag = "h2",
  size = "md",
  className = "",
}: {
  children: ReactNode;
  accent?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    sm: "text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.025em]",
    md: "text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.1] tracking-[-0.03em]",
    lg: "text-[40px] sm:text-[58px] lg:text-[68px] leading-[1.12] tracking-[-0.035em]",
    xl: "text-[44px] sm:text-[68px] lg:text-[84px] leading-[1.06] tracking-[-0.04em]",
  } as const;
  return (
    <Tag className={`text-balance font-display [font-weight:400] text-ink ${sizes[size]} ${className}`}>
      {children}
      {accent ? (
        <>
          {" "}
          {accent}
        </>
      ) : null}
    </Tag>
  );
}

export function Lede({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-pretty text-[17px] leading-[1.6] text-body sm:text-[19px] ${className}`}>{children}</p>;
}

/** Heading + lede in one centred block, the standard section opener. The eyebrow is retired. */
export function SectionHeader({
  eyebrow: _eyebrow,
  title,
  accent,
  lede,
  align = "center",
  size = "md",
  className = "",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  accent?: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Heading size={size === "lg" ? "lg" : "md"} accent={accent}>
        {title}
      </Heading>
      {lede ? <Lede className={`mt-5 max-w-xl ${center ? "mx-auto" : ""}`}>{lede}</Lede> : null}
    </Reveal>
  );
}

/**
 * The site's button, in the home page's two shapes: `primary` is the black
 * gradient button and `secondary` the white one with a chevron. `ghost` is a
 * plain text button and `inverse` a flat white one, for use on blue.
 * `arrow` is accepted for older call sites.
 */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  className?: string;
}) {
  if (variant === "primary" || variant === "secondary" || variant === "inverse") {
    return (
      <PillButton href={href} size={size} variant={variant === "primary" ? "primary" : "light"} className={className}>
        {children}
      </PillButton>
    );
  }
  const dims = size === "lg" ? "h-12 px-6 text-[16px]" : size === "sm" ? "h-9 px-4 text-[14.5px]" : "h-11 px-5 text-[15.5px]";
  return (
    <a href={href} className={`inline-flex items-center justify-center rounded-[9px] font-medium text-ink transition-colors duration-200 hover:bg-mist-2 ${dims} ${className}`}>
      {children}
    </a>
  );
}

export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md bg-mist-2 px-3 py-1 text-[13px] font-medium text-body ${className}`}>
      {children}
    </span>
  );
}

/** A check-marked bullet list used in heroes and split sections. */
export function Checklist({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-body">
          <span className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
