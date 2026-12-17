import type { ReactNode } from "react";

import { AppShell, Btn, SelectField } from "../kit";
import type { PhName } from "./engage-icons";
import { IconPillTabs, PhIcon, StatusPill } from "./engage-kit";

/* The form builder on its Logic tab: the field list on the left, the form as a visitor will see
   it in the middle (first question selected), and the rules in the inspector on the right. The
   form is "Book a service visit": nine questions, two rules. */

const ACCENT = "#1f3de0";
const TEXT = "#0f172a";
const FORM_FONT = "var(--font-sans), Inter, system-ui, sans-serif";
const ink = (pct: number) => `color-mix(in srgb, ${TEXT} ${pct}%, transparent)`;

/* ------------------------------------ field list ------------------------------------ */

const PALETTE: { label: string; items: { label: string; icon: PhName }[] }[] = [
  {
    label: "Text & input",
    items: [
      { label: "Short text", icon: "text-t" },
      { label: "Long text", icon: "text-align-left" },
      { label: "Email", icon: "at" },
      { label: "Phone", icon: "phone" },
      { label: "Number", icon: "hash" },
      { label: "Date", icon: "calendar-dots" },
      { label: "File upload", icon: "paperclip" },
    ],
  },
  {
    label: "Selection & choices",
    items: [
      { label: "Multiple choice", icon: "radio-button" },
      { label: "Checkboxes", icon: "list-checks" },
      { label: "Dropdown", icon: "caret-circle-down" },
      { label: "Consent checkbox", icon: "check-square" },
      { label: "Rating", icon: "star" },
    ],
  },
  {
    label: "Layout & advanced",
    items: [
      { label: "Text block", icon: "text-align-left" },
      { label: "Hidden field", icon: "eye-slash" },
    ],
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase text-zinc-500" style={{ letterSpacing: "0.05em" }}>
      {children}
    </div>
  );
}

function Palette() {
  return (
    <div className="flex w-[240px] shrink-0 flex-col border-r border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 p-3">
        <SectionLabel>Add field</SectionLabel>
        <div className="relative mt-2">
          <PhIcon name="magnifying-glass" size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <div className="flex h-8 items-center rounded-[8px] border border-zinc-200 bg-white pl-8 pr-3 text-[13px] text-zinc-400">Search fields…</div>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-2">
        {PALETTE.map((g) => (
          <div key={g.label} className="mb-3">
            <div className="px-1 pb-1.5">
              <SectionLabel>{g.label}</SectionLabel>
            </div>
            <div className="flex flex-col gap-1">
              {g.items.map((it) => (
                <div key={it.label} className="flex items-center gap-2.5 rounded-[8px] border border-zinc-200 bg-white px-2 py-1.5 text-[13px] text-[#18181b]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#f4f4f5] text-[#52525b]">
                    <PhIcon name={it.icon} size={15} />
                  </span>
                  {it.label}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------- canvas -------------------------------------- */

type Field = {
  label: string;
  type: "text" | "email" | "phone" | "select" | "radio" | "textarea" | "file";
  icon: PhName;
  req?: boolean;
  half?: boolean;
  opts?: string[];
  selected?: boolean;
};

const FIELDS: Field[] = [
  { label: "First name", type: "text", icon: "text-t", req: true, half: true, selected: true },
  { label: "Last name", type: "text", icon: "text-t", req: true, half: true },
  { label: "Email", type: "email", icon: "at", req: true, half: true },
  { label: "Phone", type: "phone", icon: "phone", req: true, half: true },
  { label: "Service address", type: "text", icon: "text-t", req: true },
  { label: "Service needed", type: "select", icon: "caret-circle-down", req: true },
  { label: "How urgent is it?", type: "radio", icon: "radio-button", req: true, opts: ["Emergency, no heat or water", "Within 48 hours", "This week", "Flexible, no rush"] },
  { label: "Describe the problem", type: "textarea", icon: "text-align-left" },
  { label: "Photos of the problem", type: "file", icon: "paperclip" },
];

function Preview({ f }: { f: Field }) {
  const box = "flex items-center gap-2 border px-3 text-[13px]";
  const boxStyle = { borderColor: ink(14), borderRadius: 22, color: ink(45) } as const;
  switch (f.type) {
    case "radio":
      return (
        <div className="flex flex-col gap-1.5">
          {f.opts!.map((o) => (
            <div key={o} className="flex items-center gap-2 text-[12px] opacity-80">
              <span className="inline-block h-3.5 w-3.5 rounded-full border-2" style={{ borderColor: ACCENT, opacity: 0.7 }} />
              {o}
            </div>
          ))}
        </div>
      );
    case "select":
      return (
        <div className={`${box} h-9`} style={boxStyle}>
          <span className="flex-1 truncate">Choose one</span>
          <PhIcon name="caret-down" size={14} />
        </div>
      );
    case "textarea":
      return (
        <div className={`${box} h-16 items-start py-2`} style={boxStyle}>
          Long answer
        </div>
      );
    case "file":
      return (
        <div className={`${box} h-10`} style={boxStyle}>
          <PhIcon name="paperclip" size={14} /> Upload a file
        </div>
      );
    default:
      return (
        <div className={`${box} h-10`} style={boxStyle}>
          <PhIcon name={f.icon} size={14} className="shrink-0" />
          <span className="truncate">{f.type === "email" ? "name@company.com" : "Short answer"}</span>
        </div>
      );
  }
}

function FieldCard({ f }: { f: Field }) {
  return (
    <div className={f.half ? "col-span-1" : "col-span-2"}>
      <div
        className="rounded-[16px] border p-4"
        style={f.selected ? { borderColor: ACCENT, boxShadow: `0 0 0 1px ${ACCENT}` } : { borderColor: ink(10) }}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f4f5] text-[#52525b]">
            <PhIcon name={f.icon} size={17} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[15px] font-medium">
              <span className="truncate">{f.label}</span>
              {f.req ? <span style={{ color: ACCENT }}>*</span> : null}
            </div>
            <div className="mt-3">
              <Preview f={f} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Canvas() {
  return (
    <div className="min-w-0 flex-1 overflow-hidden bg-zinc-50">
      <div className="mx-auto my-6 max-w-[768px] px-4">
        <div className="overflow-hidden rounded-[12px] border border-zinc-200 p-7" style={{ background: "#fff", color: TEXT, fontFamily: FORM_FONT }}>
          <div className="text-[24px] font-semibold leading-8">Book a service visit</div>
          <div className="mt-1 text-[14px] leading-5 opacity-70">Tell us what you need and we will confirm a time within the hour.</div>
          <p className="mt-2 text-[11px] opacity-50">Classic: everything on one page. Half-width fields sit side by side.</p>
          <div className="my-5 h-px" style={{ background: ink(10) }} />
          <div className="grid grid-cols-2 gap-4">
            {FIELDS.map((f) => (
              <FieldCard key={f.label} f={f} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------- inspector ------------------------------------ */

function Rule({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-[12px] border border-zinc-200 bg-white p-3">
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

function Sel({ children }: { children: ReactNode }) {
  return (
    <SelectField className="w-full">
      <span className="flex-1 truncate">{children}</span>
    </SelectField>
  );
}

function RuleHead({ label }: { label: string }) {
  return (
    <div className="-my-1 flex items-center justify-between">
      <SectionLabel>{label}</SectionLabel>
      {label === "If" ? (
        <span className="flex h-7 min-w-7 items-center justify-center rounded-[8px] text-zinc-500">
          <PhIcon name="trash-simple" size={14} />
        </span>
      ) : null}
    </div>
  );
}

function Inspector() {
  return (
    <div className="flex w-[320px] shrink-0 flex-col border-l border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 p-2">
        <IconPillTabs full size="sm" active={1} items={[{ label: "Field" }, { label: "Logic" }, { label: "Design" }, { label: "Settings" }]} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-3">
        <p className="text-[11px] leading-snug text-zinc-500">
          Rules run top to bottom as the visitor answers. A field targeted by a “show” rule stays hidden until its rule matches.
        </p>

        <Rule>
          <RuleHead label="If" />
          <Sel>7. How urgent is it?</Sel>
          <Sel>is</Sel>
          <Sel>Emergency, no heat or water</Sel>
          <div className="pt-1">
            <SectionLabel>Then</SectionLabel>
          </div>
          <Sel>require</Sel>
          <Sel>8. Describe the problem</Sel>
        </Rule>

        <Rule>
          <RuleHead label="If" />
          <Sel>6. Service needed</Sel>
          <Sel>is</Sel>
          <Sel>Water heater</Sel>
          <div className="pt-1">
            <SectionLabel>Then</SectionLabel>
          </div>
          <Sel>show</Sel>
          <Sel>9. Photos of the problem</Sel>
        </Rule>

        <Btn className="w-full">
          <PhIcon name="plus" size={14} />
          Add rule
        </Btn>
      </div>
    </div>
  );
}

/* --------------------------------------- page --------------------------------------- */

export function FormBuilderScreen() {
  return (
    <AppShell active="Forms" crumbs={["Forms", "Book a service visit"]}>
      <div className="flex h-full flex-col bg-white">
        {/* Top bar */}
        <div className="flex h-[52px] shrink-0 items-center gap-3 border-b border-zinc-200 bg-white px-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-zinc-500">
            <PhIcon name="arrow-left" size={20} />
          </span>
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="text-[14px] font-medium text-[#18181b]">Book a service visit</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] text-[#74746f]">
              <span className="inline-block h-[5px] w-[5px] rounded-full bg-[#0526D9]" />
              Saved
            </span>
            <StatusPill dot="blue">Live</StatusPill>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Btn>
              <PhIcon name="chart-bar" size={16} />
              Responses
            </Btn>
            <Btn>
              <PhIcon name="eye" size={16} />
              Preview
            </Btn>
            <Btn className="opacity-50">
              <PhIcon name="floppy-disk" size={16} />
              Save as draft
            </Btn>
            <Btn variant="primary">
              <PhIcon name="link-simple" size={16} />
              Share
            </Btn>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          <Palette />
          <Canvas />
          <Inspector />
        </div>
      </div>
    </AppShell>
  );
}
