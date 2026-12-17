import type { CSSProperties, ReactNode } from "react";

import { AppShell, Btn, PageHeader } from "../kit";
import { PhIcon, StatusPill } from "./engage-kit";

/* The forms list: every form as a card with a live miniature of the page a visitor sees, drawn in
   the form's own theme, then its name, whether it is live, and how it lays out. */

type Theme = {
  bg: string;
  text: string;
  accent: string;
  font?: string;
  field?: "outline" | "filled" | "underline";
  radius?: number;
  outlineButton?: boolean;
};

type Q = { label: string; kind?: "text" | "email" | "phone" | "textarea" | "select" | "radio" | "stars" | "file" | "checkbox"; half?: boolean; req?: boolean; ph?: string; opts?: string[] };

const ink = (t: Theme, pct: number) => `color-mix(in srgb, ${t.text} ${pct}%, transparent)`;
const tint = (t: Theme, pct: number) => `color-mix(in srgb, ${t.accent} ${pct}%, transparent)`;

const BLUE: Theme = { bg: "#ffffff", text: "#0f172a", accent: "#1f3de0", radius: 999, font: "var(--font-sans), Inter, system-ui, sans-serif" };

/* ---------------------------- miniature building blocks --------------------------- */

function Sheet({ t, bleed = false, children }: { t: Theme; bleed?: boolean; children: ReactNode }) {
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        left: 26,
        right: 26,
        top: 22,
        bottom: bleed ? -24 : 22,
        borderRadius: 14,
        background: t.bg,
        color: t.text,
        fontFamily: t.font,
        border: `1px solid ${ink(t, 8)}`,
        boxShadow: "0 1px 2px rgba(15,23,42,0.06), 0 14px 36px rgba(15,23,42,0.14)",
      }}
    >
      {children}
    </div>
  );
}

function MiniButton({ t, label, arrow = false, large = false }: { t: Theme; label: string; arrow?: boolean; large?: boolean }) {
  const outline = t.outlineButton;
  return (
    <span
      className="inline-flex items-center gap-1.5 font-semibold"
      style={{
        padding: large ? "8px 16px" : "6px 14px",
        fontSize: large ? 13 : 12,
        borderRadius: Math.min(t.radius ?? 12, 999),
        background: outline ? "transparent" : t.accent,
        color: outline ? t.accent : "#fff",
        border: outline ? `1.5px solid ${t.accent}` : "1.5px solid transparent",
      }}
    >
      {label}
      {arrow ? <PhIcon name="arrow-right-bold" size={14} /> : null}
    </span>
  );
}

function Control({ q, t }: { q: Q; t: Theme }) {
  const radius = Math.min(t.radius ?? 12, 999);
  const box: CSSProperties =
    t.field === "underline"
      ? { borderBottom: `2px solid ${ink(t, 18)}` }
      : t.field === "filled"
        ? { background: ink(t, 5), borderRadius: radius }
        : { border: `1px solid ${ink(t, 18)}`, borderRadius: radius };
  const base = "flex w-full items-center gap-2 text-[12px] " + (t.field === "underline" ? "h-8" : "h-8 px-3");
  const ph = (s: string) => <span style={{ color: ink(t, 40) }}>{s}</span>;
  switch (q.kind) {
    case "textarea":
      return (
        <div className={base} style={{ ...box, height: 56, alignItems: "flex-start", paddingTop: 8 }}>
          {ph(q.ph ?? "Type your answer…")}
        </div>
      );
    case "select":
      return (
        <div className={base + " justify-between"} style={box}>
          {ph(q.ph ?? "Choose one")}
          <PhIcon name="caret-down" size={14} style={{ color: ink(t, 45) }} />
        </div>
      );
    case "radio":
      return (
        <div className="flex flex-col gap-1.5">
          {(q.opts ?? []).slice(0, 2).map((o, i) => (
            <div key={o} className="flex items-center gap-2 px-2.5 text-[12px]" style={{ height: 30, border: `1.5px solid ${ink(t, 12)}`, borderRadius: radius }}>
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[9px] font-semibold" style={{ borderColor: ink(t, 25), color: ink(t, 55) }}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="truncate">{o}</span>
            </div>
          ))}
        </div>
      );
    case "stars":
      return (
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <PhIcon key={i} name="star" size={20} style={{ color: ink(t, 30) }} />
          ))}
        </div>
      );
    case "file":
      return (
        <div className={base} style={{ ...box, borderStyle: "dashed" }}>
          <PhIcon name="paperclip" size={14} style={{ color: ink(t, 45) }} />
          {ph("Upload a file")}
        </div>
      );
    default:
      return (
        <div className={base} style={box}>
          {ph(q.ph ?? (q.kind === "email" ? "name@company.com" : q.kind === "phone" ? "+1 555 000 0000" : "Type your answer…"))}
        </div>
      );
  }
}

function Page({ t, title, body, qs, button = "Submit", step }: { t: Theme; title: string; body?: string; qs: Q[]; button?: string; step?: { n: number; of: number } }) {
  return (
    <Sheet t={t} bleed>
      {step ? (
        <div style={{ height: 3, background: ink(t, 8) }}>
          <div className="h-full" style={{ width: `${(step.n / step.of) * 100}%`, background: t.accent }} />
        </div>
      ) : null}
      <div className="px-8 pb-6 pt-6">
        <div className="truncate text-[20px] font-semibold leading-tight">{title}</div>
        {body ? <div className="mt-1 truncate text-[12px] opacity-60">{body}</div> : null}
        {step ? (
          <div className="mt-3 text-[11px] font-medium" style={{ color: t.accent }}>
            Step {step.n} of {step.of}
          </div>
        ) : null}
        <div className="mt-4 grid grid-cols-2 gap-x-3.5 gap-y-3.5">
          {qs.map((q) => (
            <div key={q.label} className={`min-w-0 ${q.half ? "col-span-1" : "col-span-2"}`}>
              <div className="mb-1.5 truncate text-[12px] font-medium">
                {q.label}
                {q.req ? <span style={{ color: t.accent }}> *</span> : null}
              </div>
              <Control q={q} t={t} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          {step ? (
            <>
              <span className="text-[12px] font-medium opacity-30" style={{ color: t.accent }}>
                ← Back
              </span>
              <MiniButton t={t} label="Next" arrow />
            </>
          ) : (
            <MiniButton t={t} label={button} />
          )}
        </div>
      </div>
    </Sheet>
  );
}

function Chat({ t, assistant, intro, ask, chips }: { t: Theme; assistant: string; intro: string; ask: string; chips?: string[] }) {
  const bubble = "max-w-[78%] self-start px-3 py-2 text-[12px] leading-snug";
  return (
    <Sheet t={t}>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2.5 px-5 py-3" style={{ borderBottom: `1px solid ${ink(t, 8)}` }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold text-white" style={{ background: t.accent }}>
            {assistant.slice(0, 1)}
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold">{assistant}</div>
            <div className="flex items-center gap-1 text-[10px] opacity-60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
            </div>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 px-5 pb-3">
          <div className={bubble} style={{ background: ink(t, 7), borderRadius: 16, borderBottomLeftRadius: 6 }}>
            {intro}
          </div>
          <div className={bubble} style={{ background: ink(t, 7), borderRadius: 16, borderBottomLeftRadius: 6 }}>
            {ask}
          </div>
          {chips?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <span key={c} className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ border: `1px solid ${t.accent}`, color: t.accent, background: tint(t, 6) }}>
                  {c}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-2 px-5 pb-4 pt-2.5" style={{ borderTop: `1px solid ${ink(t, 8)}` }}>
          <div className="flex h-9 flex-1 items-center px-3 text-[12px]" style={{ border: `1px solid ${ink(t, 15)}`, borderRadius: 16, color: ink(t, 40) }}>
            Type your answer…
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: t.accent }}>
            <PhIcon name="paper-plane-right-fill" size={16} />
          </span>
        </div>
      </div>
    </Sheet>
  );
}

function Welcome({ t, title, body, button }: { t: Theme; title: string; body: string; button: string }) {
  return (
    <Sheet t={t}>
      <div className="flex h-full flex-col items-center justify-center px-12 text-center">
        <div className="line-clamp-2 text-[24px] font-semibold leading-tight">{title}</div>
        <div className="mt-2 line-clamp-2 max-w-[340px] text-[13px] opacity-70">{body}</div>
        <div className="mt-4">
          <MiniButton t={t} label={button} arrow large />
        </div>
      </div>
    </Sheet>
  );
}

function Question({ t, n, q, help }: { t: Theme; n: number; q: Q; help?: string }) {
  return (
    <Sheet t={t}>
      <div className="flex h-full flex-col">
        <div style={{ height: 3, background: ink(t, 8) }}>
          <div className="h-full" style={{ width: "33%", background: t.accent }} />
        </div>
        <div className="relative flex min-h-0 flex-1 items-center px-12">
          <div className="w-full max-w-[360px]">
            <div className="text-[11px] font-medium" style={{ color: t.accent }}>
              {n} <span className="opacity-40">→</span>
            </div>
            <div className="mt-0.5 text-[20px] font-semibold leading-tight">
              {q.label}
              {q.req ? <span style={{ color: t.accent }}> *</span> : null}
            </div>
            {help ? <div className="mt-1 truncate text-[12px] opacity-60">{help}</div> : null}
            <div className="mt-3.5">
              <Control q={q} t={t} />
            </div>
            <div className="mt-4 flex items-center gap-2.5">
              <MiniButton t={t} label="OK" arrow />
              <span className="text-[10px] opacity-40">press Enter ↵</span>
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex gap-1">
            {(["arrow-up", "arrow-down"] as const).map((n2, i) => (
              <span key={n2} className="flex h-6 w-6 items-center justify-center rounded text-white" style={{ background: t.accent, opacity: i === 0 ? 0.35 : 1 }}>
                <PhIcon name={n2} size={14} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </Sheet>
  );
}

/* --------------------------------------- forms -------------------------------------- */

type FormCard = { name: string; status: "live" | "draft" | "pending"; layout: string; fields: number; scene: ReactNode; backdrop?: string };

const DARK: Theme = { bg: "#0f172a", text: "#e2e8f0", accent: "#3b82f6", field: "filled", radius: 12 };
const SAGE: Theme = { bg: "#f6f1e8", text: "#2f3a33", accent: "#56735f", field: "filled", radius: 12 };
const CREAM: Theme = { bg: "#faf7f2", text: "#292524", accent: "#b45309", field: "underline", radius: 4, font: 'Georgia, "Times New Roman", serif' };

const FORMS: FormCard[
  ] = [
  {
    name: "Book a service visit",
    status: "live",
    layout: "Single page",
    fields: 9,
    scene: (
      <Page
        t={BLUE}
        title="Book a service visit"
        body="Tell us what you need and we will confirm a time within the hour."
        qs={[
          { label: "First name", half: true, req: true },
          { label: "Last name", half: true, req: true },
          { label: "Email", kind: "email", half: true, req: true },
          { label: "Phone", kind: "phone", half: true, req: true },
          { label: "Service address", req: true },
          { label: "Service needed", kind: "select", req: true },
        ]}
      />
    ),
  },
  {
    name: "Request a quote",
    status: "live",
    layout: "AI chat",
    fields: 7,
    scene: <Chat t={BLUE} assistant="Brightwater Assistant" intro="Hi! I'm Brightwater's assistant. What can we help you with today?" ask="Your name" />,
  },
  {
    name: "Comfort Plan signup",
    status: "live",
    layout: "One at a time",
    fields: 4,
    scene: <Welcome t={BLUE} title="Never miss a tune-up" body="Two visits a year, priority scheduling and 10% off repairs. It takes under a minute." button="Get started" />,
  },
  {
    name: "Water test sign-up",
    status: "live",
    layout: "Single page",
    fields: 5,
    scene: (
      <Page
        t={SAGE}
        title="Free water test"
        body="Find out what is in your water before you buy a softener."
        button="Request a test kit"
        qs={[
          { label: "Full name", req: true },
          { label: "Email", kind: "email", half: true, req: true },
          { label: "Phone", kind: "phone", half: true },
          { label: "Home type", kind: "select" },
        ]}
      />
    ),
  },
  {
    name: "How did we do?",
    status: "draft",
    layout: "Multi-step",
    fields: 2,
    scene: <Page t={BLUE} title="How did we do?" step={{ n: 1, of: 2 }} qs={[{ label: "How was your visit?", kind: "stars", req: true }]} />,
  },
  {
    name: "Request a callback",
    status: "live",
    layout: "One at a time",
    fields: 3,
    scene: <Question t={BLUE} n={1} q={{ label: "What is the best number to reach you?", kind: "phone", req: true }} help="A technician will call you back within the hour." />,
  },
  {
    name: "Emergency repair request",
    status: "pending",
    layout: "AI chat",
    fields: 6,
    scene: <Chat t={DARK} assistant="Brightwater Dispatch" intro="No heat, no water or a leak? Tell me what is happening and I will send the nearest technician." ask="What is the address?" />,
  },
  {
    name: "Join the Brightwater crew",
    status: "draft",
    layout: "Multi-step",
    fields: 8,
    scene: (
      <Page
        t={CREAM}
        title="Join the Brightwater crew"
        body="Technicians and apprentices, plumbing and HVAC."
        step={{ n: 1, of: 3 }}
        qs={[
          { label: "Full name", req: true },
          { label: "Role you are applying for", kind: "select", req: true },
          { label: "Years of experience", half: true },
          { label: "Licence number", half: true },
        ]}
      />
    ),
  },
  {
    name: "Commercial service enquiry",
    status: "live",
    layout: "Single page",
    fields: 7,
    scene: (
      <Page
        t={BLUE}
        title="Commercial service enquiry"
        body="Maintenance contracts for offices, shops and rental properties."
        button="Send enquiry"
        qs={[
          { label: "Company name", req: true },
          { label: "Contact name", half: true, req: true },
          { label: "Phone", kind: "phone", half: true, req: true },
          { label: "Type of building", kind: "select" },
        ]}
      />
    ),
  },
  {
    name: "Refer a neighbour",
    status: "live",
    layout: "One at a time",
    fields: 3,
    scene: <Welcome t={SAGE} title="Know someone who needs a hand?" body="Send a friend our way and you both get $50 off your next visit." button="Refer a friend" />,
  },
  {
    name: "Warranty claim",
    status: "draft",
    layout: "Single page",
    fields: 6,
    scene: (
      <Page
        t={BLUE}
        title="Warranty claim"
        body="Tell us what went wrong and we will book a free re-visit."
        button="Submit claim"
        qs={[
          { label: "Job number", half: true, req: true },
          { label: "Date of service", half: true },
          { label: "What is not working?", kind: "textarea", req: true },
          { label: "Photos", kind: "file" },
        ]}
      />
    ),
  },
  {
    name: "Plan renewal",
    status: "live",
    layout: "AI chat",
    fields: 5,
    scene: <Chat t={BLUE} assistant="Brightwater Assistant" intro="Hi! Your Comfort Plan renews next month. I can help you with that." ask="Would you like to keep your plan as it is?" chips={["Renew as is", "Change my plan"]} />,
  },

];

function Card({ f }: { f: FormCard }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[12px] border border-zinc-200 bg-white">
      <div className="relative overflow-hidden border-b border-zinc-100 bg-zinc-50" style={{ aspectRatio: "16 / 10" }}>
        {/* The miniature is drawn at 560 x 350 and scaled to the card, as the app does. */}
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: 560, height: 350, transform: "scale(0.5607)", background: f.backdrop ?? "#f1f2f5" }}>
          {f.scene}
        </div>
      </div>
      <div className="flex items-start gap-2 p-3.5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-medium text-[#18181b]">{f.name}</div>
          <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#74746f]">
            <StatusPill dot={f.status === "live" ? "blue" : f.status === "pending" ? "grey" : undefined}>
              {f.status === "live" ? "Live" : f.status === "pending" ? "Unpublished changes" : "Draft"}
            </StatusPill>
            <span>{f.layout}</span>
            <span aria-hidden>·</span>
            <span>{f.fields} fields</span>
          </div>
        </div>
        <PhIcon name="dots-three" size={20} className="-mr-1 mt-1 shrink-0 text-zinc-500" />
      </div>
    </div>
  );
}

export function FormsListScreen() {
  return (
    <AppShell active="Forms" title="Forms">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader
          title="Forms"
          description="Native lead-capture forms — host or embed anywhere."
          actions={
            <Btn variant="primary" icon="plus">
              New form
            </Btn>
          }
        />
        <div className="grid grid-cols-4 gap-4">
          {FORMS.map((f) => (
            <Card key={f.name} f={f} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
