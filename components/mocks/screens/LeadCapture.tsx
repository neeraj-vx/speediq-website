import type { ReactNode } from "react";

import { ChannelIcon, GoogleIcon } from "@/components/channels/channel-icon";

import { AppShell, Btn, PageHeader } from "../kit";
import { AppBadge, AppCard, Ph, SmBtn } from "./crm-kit";
import type { PhiName } from "./crm-icons";

/* Lead Capture: your own ways in (web forms, API and webhooks, tawk.to live chat) and, below,
   the social and ad integrations. Facebook and Instagram, and Google Ads, are shown connected;
   LinkedIn is not launched yet. */

function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] ${className}`}>{children}</span>;
}

function MethodCard({
  icon,
  title,
  sub,
  desc,
  badge,
  action,
}: {
  icon: PhiName;
  title: string;
  sub: string;
  desc: string;
  badge?: string;
  action: ReactNode;
}) {
  return (
    <AppCard className="flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-zinc-100 text-zinc-600">
            <Ph name={icon} size={20} />
          </span>
          <div>
            <div className="text-[14px] font-semibold leading-tight text-[#111827]">{title}</div>
            <div className="text-[12px] leading-4 text-[#6b7280]">{sub}</div>
          </div>
        </div>
        {badge ? <AppBadge variant="secondary">{badge}</AppBadge> : null}
      </div>
      <p className="text-[14px] leading-[22.75px] text-[#6b7280]">{desc}</p>
      <div className="mt-auto pt-1">{action}</div>
    </AppCard>
  );
}

type Status = "connected" | "off" | "soon";

function StatusPill({ state }: { state: Status }) {
  const dot = state === "connected" ? "bg-[#0526d9]" : state === "off" ? "bg-zinc-400" : "bg-zinc-300";
  const text = state === "connected" ? "Connected" : state === "off" ? "Not connected" : "Coming soon";
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-[8px] bg-zinc-100 px-2 py-0.5 text-[11.5px] font-medium ${state === "connected" ? "text-zinc-700" : "text-zinc-600"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {text}
    </span>
  );
}

function ProviderCard({
  tile,
  brand,
  sub,
  what,
  tags,
  state,
}: {
  tile: ReactNode;
  brand: string;
  sub: string;
  what: string;
  tags: string[];
  state: Status;
}) {
  return (
    <AppCard className="flex flex-col gap-3.5 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {tile}
          <div className="min-w-0">
            <div className="truncate text-[14px] font-semibold leading-tight text-[#111827]">{brand}</div>
            <div className="text-[12px] leading-4 text-[#6b7280]">{sub}</div>
          </div>
        </div>
        <StatusPill state={state} />
      </div>
      <p className="text-[14px] leading-[22.75px] text-[#6b7280]">{what}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span key={t} className="rounded-[8px] bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-1">
        {state === "connected" ? (
          <SmBtn className="w-full !justify-between">
            Manage
            <Ph name="faders-horizontal" size={16} />
          </SmBtn>
        ) : (
          <SmBtn className="w-full opacity-50">Coming soon</SmBtn>
        )}
      </div>
    </AppCard>
  );
}

export function LeadCaptureScreen() {
  return (
    <AppShell active="Lead Capture" title="Lead Capture">
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col gap-6 px-8 pt-7">
        <PageHeader
          title="Lead Capture"
          description="Every way to bring leads into your pipeline — web forms, social & ad integrations, and your own systems. All in one place."
        />

        {/* Your own capture methods */}
        <div className="grid grid-cols-2 gap-4">
          <MethodCard
            icon="file-text"
            title="Web forms"
            sub="Hosted or embedded"
            badge="4 forms"
            desc="Build a hosted form or embed one on your website. Submissions land straight in your pipeline."
            action={<Btn variant="primary" icon="file-text">Manage forms</Btn>}
          />
          <MethodCard
            icon="code"
            title="API & webhooks"
            sub="For developers"
            desc="A secure URL to POST leads from a custom system, partner feed, or automation tool."
            action={
              <Btn>
                Open <Ph name="arrow-right" size={16} />
              </Btn>
            }
          />
        </div>

        {/* Live chat */}
        <div className="grid grid-cols-2 gap-4">
          <AppCard className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Tile className="bg-zinc-100">
                  <ChannelIcon channel="tawk" className="h-6 w-6" />
                </Tile>
                <div>
                  <div className="text-[14px] font-semibold leading-tight text-[#111827]">tawk.to</div>
                  <div className="text-[12px] leading-4 text-[#6b7280]">Live chat → Hub inbox</div>
                </div>
              </div>
              <SmBtn variant="primary">
                <Ph name="link-simple" size={14} /> Connect
              </SmBtn>
            </div>
            <p className="text-[14px] leading-[22.75px] text-[#6b7280]">
              Bring live chats from your website into the Inbox. Visitors who share an email or phone become leads automatically, tagged with the property&apos;s display name. Have
              tawk.to REST API access? Add your API key to reply to open chats straight from the Hub.
            </p>
            <div className="text-[12px] leading-4 text-[#6b7280]">Not connected.</div>
            <div className="flex items-center justify-between rounded-[8px] bg-zinc-50 px-3 py-2 text-[12px] font-medium leading-4 text-[#111827]">
              How to set up in tawk.to
              <Ph name="caret-down" size={14} className="text-[#6b7280]" />
            </div>
          </AppCard>
        </div>

        {/* Social and ad integrations */}
        <section className="space-y-4">
          <div>
            <div className="text-[14px] font-semibold leading-5 text-[#111827]">Integrations</div>
            <div className="mt-1 text-[14px] leading-5 text-[#6b7280]">Connect your ad & social accounts to capture leads, comments, and DMs — automatically.</div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <ProviderCard
              tile={
                <Tile className="gap-1 bg-zinc-100">
                  <ChannelIcon channel="facebook" className="h-5 w-5" />
                  <ChannelIcon channel="instagram" className="h-5 w-5" />
                </Tile>
              }
              brand="Facebook & Instagram"
              sub="Meta"
              what="Capture lead-ad forms, turn post comments into leads, and auto-reply to DMs."
              tags={["Lead ads", "Comments", "DM auto-reply"]}
              state="connected"
            />
            <ProviderCard
              tile={
                <Tile className="bg-zinc-100">
                  <GoogleIcon className="h-[22px] w-[22px]" />
                </Tile>
              }
              brand="Google Ads"
              sub="Google"
              what="Capture leads from your Google Ads lead forms, synced automatically."
              tags={["Lead forms"]}
              state="connected"
            />
            <ProviderCard
              tile={
                <Tile className="bg-zinc-100">
                  <ChannelIcon channel="linkedin" className="h-6 w-6" />
                </Tile>
              }
              brand="LinkedIn"
              sub="Lead Sync"
              what="Capture LinkedIn Lead Gen Forms and post comments in real time."
              tags={["Lead ads", "Comments"]}
              state="soon"
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
