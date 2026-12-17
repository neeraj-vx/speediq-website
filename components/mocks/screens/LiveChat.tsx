import { AppShell, Btn, PageHeader, Toggle } from "../kit";
import type { WidgetMark } from "./engage-icons";
import { AppCard, CardHead, FieldLabel, Help, IconPillTabs, InputBox, MarkIcon, PhIcon, StatusPill } from "./engage-kit";

/* Live chat settings: the widget's appearance on the left, the install snippet and the real
   widget preview pinned on the right. Brightwater's widget is teal, which is why the preview
   is not the app's blue: it is the customer's brand. */

const ACCENT = "#0f766e";
const MARKS: WidgetMark[] = ["spark", "bubble", "bolt", "orbit", "headset", "wave", "heart", "star", "chats", "teardrop", "lifebuoy", "question", "robot", "smiley", "team", "rocket"];

/* ----------------------------- the visitor widget ----------------------------- */

const WIDGET_CARD = { border: "1px solid rgba(0,0,0,.07)", borderRadius: 16, background: "#fff", padding: 16 } as const;

function Widget() {
  return (
    <div className="flex h-full flex-col bg-white" style={{ fontSize: 14, lineHeight: 1.5, color: "#0a0a0a" }}>
      {/* White header: the brand mark in the accent, name and a status line. */}
      <div className="flex items-center justify-between gap-3" style={{ padding: "18px 20px 16px", borderBottom: "1px solid rgba(0,0,0,.05)" }}>
        <div className="flex min-w-0 items-center gap-2.5">
          <MarkIcon name="spark" size={24} color={ACCENT} />
          <div className="min-w-0">
            <div className="truncate" style={{ font: "600 16px/1.25 inherit", letterSpacing: "-0.01em" }}>
              Brightwater Home Services
            </div>
            <div className="truncate" style={{ margin: "1px 0 0", fontSize: 12, lineHeight: 1.3, color: "#6b6560" }}>
              Typically replies instantly
            </div>
          </div>
        </div>
        <PhIcon name="x-bold" size={16} className="shrink-0 text-[#6b6560]" style={{ margin: "0 4px 0 0" }} />
      </div>

      {/* Home tab */}
      <div className="min-h-0 flex-1 overflow-hidden" style={{ padding: "4px 18px 18px" }}>
        <div style={{ margin: "8px 0 6px", fontSize: 24, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
          Hi, welcome to Brightwater
        </div>
        <div style={{ margin: "0 0 16px", fontSize: 14, color: "#6b6560" }}>Plumbing and HVAC, same-day service.</div>

        <div className="relative" style={{ marginBottom: 12 }}>
          <div style={{ border: "1px solid rgba(0,0,0,.1)", borderRadius: 16, background: "#fafafa", padding: "10px 14px", fontSize: 14, color: "#9a948e", height: 42 }}>
            Search for help
          </div>
          <PhIcon name="magnifying-glass" size={16} className="absolute" style={{ right: 14, top: 13, opacity: 0.45 }} />
        </div>

        <div style={WIDGET_CARD}>
          <div style={{ margin: "0 0 14px", fontSize: 14, color: "#6b6560" }}>Ask us anything, or share your feedback.</div>
          <div className="text-center text-white" style={{ background: ACCENT, borderRadius: 14, padding: "11px 16px", font: "600 14px inherit" }}>
            Send us a message
          </div>
        </div>

        <div style={{ ...WIDGET_CARD, marginTop: 12, paddingTop: 6, paddingBottom: 6 }}>
          {["Service plans and pricing", "Book a free estimate"].map((l, i) => (
            <div key={l} className="flex items-center justify-between gap-3" style={{ padding: "10px 2px", borderTop: i ? "1px solid #f0eeec" : undefined, fontSize: 14 }}>
              <span>{l}</span>
              <PhIcon name="caret-right-bold" size={14} style={{ opacity: 0.4 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex bg-white" style={{ borderTop: "1px solid rgba(0,0,0,.06)", padding: "6px 4px 8px" }}>
        {(
          [
            ["Home", "house", true],
            ["Messages", "chat-circle-dots", false],
            ["Help", "question", false],
          ] as const
        ).map(([label, icon, on]) => (
          <div key={label} className="flex flex-1 flex-col items-center" style={{ gap: 3, padding: "6px 4px", color: on ? ACCENT : "#9a948e", font: "500 11px inherit" }}>
            <PhIcon name={icon} size={18} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------- the page ----------------------------------- */

export function LiveChatScreen() {
  return (
    <AppShell active="Live Chat" title="Live Chat">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader
          title="Live chat"
          description="An embeddable chat widget for your website. Conversations land in your inbox and the AI can answer for you."
          actions={<StatusPill dot="blue">Live</StatusPill>}
        />

        {/* One project can run several live chats. */}
        <div className="flex items-center gap-2">
          <span className="mr-1 text-[12px] font-medium uppercase text-[#74746f]" style={{ letterSpacing: "0.05em" }}>
            Live chats
          </span>
          <div className="flex items-center gap-1.5">
            <span className="mock-btn-dark flex h-8 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0526D9]" />
              Website chat
            </span>
            <span className="flex h-8 items-center gap-1.5 rounded-[8px] bg-zinc-100 px-3 text-[13px] font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0526D9]" />
              Service plans page
            </span>
          </div>
          <Btn>+ New live chat</Btn>
        </div>

        <div className="grid min-h-0 flex-1 items-start gap-6" style={{ gridTemplateColumns: "minmax(0,1fr) 380px" }}>
          {/* Settings */}
          <div className="flex min-w-0 flex-col gap-6">
            <IconPillTabs
              full
              active={0}
              items={[
                { label: "Appearance", icon: "palette" },
                { label: "Content", icon: "layout" },
                { label: "Lead capture", icon: "user-plus" },
                { label: "AI", icon: "sparkle" },
                { label: "Security", icon: "shield-check" },
              ]}
            />

            <AppCard>
              <CardHead title="Appearance" description="How the launcher and panel look on your site." />
              <div className="flex flex-col gap-5 px-5 pb-5">
                <div className="flex items-center justify-between gap-4">
                  <FieldLabel>Show the chat widget</FieldLabel>
                  <Toggle on />
                </div>

                <div className="flex flex-col gap-2">
                  <FieldLabel>Widget name</FieldLabel>
                  <InputBox>Website chat</InputBox>
                </div>

                <div className="flex flex-col gap-2">
                  <FieldLabel>Name shown to visitors</FieldLabel>
                  <InputBox>Brightwater Home Services</InputBox>
                  <Help>The title in the chat header. Leave empty to use the chat&apos;s name above.</Help>
                </div>

                <div className="flex flex-col gap-2">
                  <FieldLabel>Logo</FieldLabel>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-zinc-200 bg-zinc-50 text-[12px] text-[#74746f]">—</span>
                    <span className="flex h-8 w-[320px] items-center gap-2 rounded-[8px] border border-zinc-200 bg-white px-3 text-[13px]">
                      <span className="font-medium text-zinc-800">Choose File</span>
                      <span className="text-zinc-500">No file chosen</span>
                    </span>
                  </div>
                  <Help>PNG, JPG, WebP or GIF, up to 2MB. Shown in the widget header and on the Home tab.</Help>
                </div>

                <div className="flex flex-col gap-2">
                  <FieldLabel>Brand mark</FieldLabel>
                  <Help>Shown when no logo is uploaded. Drawn in your accent colour, with no background.</Help>
                  <div className="flex flex-wrap gap-2">
                    {MARKS.map((m, i) => (
                      <span
                        key={m}
                        className={`flex h-11 w-11 items-center justify-center rounded-[8px] border ${i === 0 ? "border-[#0526D9] ring-1 ring-[#0526D9]" : "border-zinc-200"}`}
                        style={{ color: ACCENT }}
                      >
                        <MarkIcon name={m} size={22} />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <FieldLabel>Accent colour</FieldLabel>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-12 shrink-0 items-center justify-center rounded-[8px] border border-zinc-200 bg-white p-1">
                      <span className="h-full w-full rounded-[3px]" style={{ background: ACCENT }} />
                    </span>
                    <InputBox mono className="!w-32">
                      {ACCENT}
                    </InputBox>
                  </div>
                  <Help>Paste a hex code or pick a colour.</Help>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[14px] font-medium leading-none text-[#18181b]">Launcher position</span>
                  <div className="flex gap-2">
                    {[
                      ["Bottom right", true],
                      ["Bottom left", false],
                    ].map(([label, on]) => (
                      <span
                        key={String(label)}
                        className={`flex flex-1 items-center gap-3 rounded-[8px] border p-3 text-[14px] ${on ? "border-[#0526D9] bg-[#0526D9]/5" : "border-zinc-200"}`}
                      >
                        <span className="relative h-9 w-12 shrink-0 rounded-[4px] border border-zinc-200 bg-white">
                          <span className={`absolute bottom-1 h-3 w-3 rounded-full ${on ? "right-1" : "left-1"}`} style={{ background: ACCENT }} />
                        </span>
                        <span className="leading-tight">{label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AppCard>
          </div>

          {/* Install + live preview */}
          <div className="flex flex-col gap-6">
            <AppCard>
              <CardHead title="Install" description="Paste this before the closing </body> tag on every page where you want the chat to appear." />
              <div className="flex flex-col gap-3 px-5 pb-5">
                <div className="overflow-hidden whitespace-pre rounded-[8px] border border-zinc-200 bg-zinc-50 p-3 font-mono text-[12px] leading-4 text-[#18181b]">
                  {'<script src="https://app.speediq.ai/embed/chat.js" data-key="wc_8f3a1c2e" async></script>'}
                </div>
                <Btn className="self-start">
                  <PhIcon name="copy" size={14} />
                  Copy snippet
                </Btn>
              </div>
            </AppCard>

            <AppCard>
              <CardHead
                title="Preview"
                description="The real widget, as visitors see it. It refreshes when you save."
                right={
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-zinc-500">
                    <PhIcon name="arrows-clockwise" size={16} />
                  </span>
                }
              />
              <div className="px-5 pb-5">
                <div className="overflow-hidden rounded-[12px] border border-zinc-200" style={{ height: 470 }}>
                  <Widget />
                </div>
                <div className="mock-btn-dark mt-3 flex h-8 items-center justify-center rounded-[8px] text-[13px] font-medium">
                  Open live preview
                </div>
              </div>
            </AppCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
