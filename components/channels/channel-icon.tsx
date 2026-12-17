import type { ReactElement } from "react";

/**
 * THE channel icons. Wherever the site means "WhatsApp", "Email", "SMS", "Calls", "Instagram"…
 * it renders one of these, never a generic line glyph:
 *
 *   <ChannelIcon channel="whatsapp" className="size-4" />
 *
 * Every icon has its colour baked into the SVG, so it looks the same on a white card, a grey chip,
 * in a table cell or inside a button, whatever CSS surrounds it. Solid marks, not outlines.
 *
 * This is a copy of the app's own set (components/channels/channel-icon.tsx in the main project),
 * self-contained because the marketing site cannot import from the app. Keep the two in step.
 */

export type ChannelKey =
  | "whatsapp"
  | "email"
  | "sms"
  | "voice"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "linkedin"
  | "x"
  | "tawk"
  | "webchat";

/** The brand colour of each channel (for the icon, and for anything that needs to match it). */
export const CHANNEL_COLOR: Record<ChannelKey, string> = {
  whatsapp: "#25D366",
  email: "#EA4335", // Gmail red
  sms: "#3B82F6",
  voice: "#8B5CF6",
  instagram: "#E1306C",
  facebook: "#1877F2",
  tiktok: "#111111",
  linkedin: "#0A66C2",
  x: "#111111",
  tawk: "#03A84E",
  webchat: "#14B8A6",
};

/** How each channel is written in running UI ("Voice" is "Calls" in some places; use the label you need). */
export const CHANNEL_LABEL: Record<ChannelKey, string> = {
  whatsapp: "WhatsApp",
  email: "Email",
  sms: "SMS",
  voice: "Voice",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  x: "X",
  tawk: "tawk.to",
  webchat: "Live chat",
};

type IconProps = {
  className?: string;
  color?: string;
  /** Pixel size, as a width and height on the SVG (use className for a Tailwind size instead). */
  size?: number;
  /** All-white mark with its inner details knocked out: for sitting on a solid-blue selected pill. */
  white?: boolean;
};

type Glyph = (props: IconProps) => ReactElement;

/** An icon as a plain component of just a className, which is what menus and icon lists expect. */
export type ChannelGlyph = (props: { className?: string }) => ReactElement;

function FacebookIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

/** Instagram as a solid mark: a filled brand-pink rounded square with the camera knocked out in white. */
function InstagramSolidIcon({ className, size, white }: IconProps) {
  if (white) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="#fff" fillRule="evenodd" aria-hidden="true">
        <path d="M7 .5h10A6.5 6.5 0 0 1 23.5 7v10a6.5 6.5 0 0 1-6.5 6.5H7A6.5 6.5 0 0 1 .5 17V7A6.5 6.5 0 0 1 7 .5zM12 6.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 0 0 0-11.2zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2zM17.8 4.85a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="23" height="23" rx="6.5" fill="#E1306C" />
      <circle cx="12" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="17.8" cy="6.2" r="1.35" fill="#fff" />
    </svg>
  );
}

/** A solid phone handset for calls. */
function VoiceCallIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function LinkedInIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TikTokIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function XIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/** The solid logo: a filled brand-green speech bubble with the handset knocked out in white. */
function WhatsAppIcon({ className, size, white }: IconProps) {
  if (white) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="#fff" fillRule="evenodd" aria-hidden="true">
        <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.335-1.652a11.882 11.882 0 005.71 1.454h.006c6.585 0 11.946-5.359 11.949-11.945a11.821 11.821 0 00-3.481-8.418zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path
        fill="#25D366"
        d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.335-1.652a11.882 11.882 0 005.71 1.454h.006c6.585 0 11.946-5.359 11.949-11.945a11.821 11.821 0 00-3.481-8.418z"
      />
      <path
        fill="#fff"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"
      />
    </svg>
  );
}

/** The Gmail "M" in Gmail red, for email. Like WhatsApp, it carries its own colour. */
function GmailIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "#EA4335"} aria-hidden="true">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  );
}

function SmsIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M4.5 3h15A2.5 2.5 0 0 1 22 5.5v9a2.5 2.5 0 0 1-2.5 2.5H9.4l-4.06 3.48A1 1 0 0 1 3.7 19.7V17H4.5A2.5 2.5 0 0 1 2 14.5v-9A2.5 2.5 0 0 1 4.5 3Zm3 6.2a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm4.5 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm4.5 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" />
    </svg>
  );
}

/** SpeedIQ's own live chat: a solid speech bubble with three white dots. */
function LiveChatIcon({ className, color, size, white }: IconProps) {
  if (white) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="#fff" fillRule="evenodd" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.04 2 11c0 2.5 1.1 4.74 2.9 6.4L4 22l4.9-2.1c.98.27 2.02.4 3.1.4 5.52 0 10-4.04 10-9S17.52 2 12 2zM8 9.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM12 9.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM16 9.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.04 2 11c0 2.5 1.1 4.74 2.9 6.4L4 22l4.9-2.1c.98.27 2.02.4 3.1.4 5.52 0 10-4.04 10-9S17.52 2 12 2z" />
      <circle cx="8" cy="11" r="1.25" fill="#fff" />
      <circle cx="12" cy="11" r="1.25" fill="#fff" />
      <circle cx="16" cy="11" r="1.25" fill="#fff" />
    </svg>
  );
}

/** tawk.to mark: a simplified speech bubble. */
function TawkIcon({ className, color, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? "currentColor"} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.05 2 11.05c0 2.84 1.44 5.38 3.7 7.08V22l3.55-1.95c.88.24 1.8.37 2.75.37 5.52 0 10-4.05 10-9.05S17.52 2 12 2zm1.1 12.7h-5.3v-1.5h5.3v1.5zm2.9-3.4H7.8V9.8h8.2v1.5z" />
    </svg>
  );
}

/**
 * Google's multicolour "G". Not a channel: it marks Google as a lead source (Google Ads, Business
 * Profile), so it sits beside the channel set instead of in it.
 */
export function GoogleIcon({ className, size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

const GLYPH: Record<ChannelKey, Glyph> = {
  whatsapp: WhatsAppIcon,
  email: GmailIcon,
  sms: SmsIcon,
  voice: VoiceCallIcon,
  instagram: InstagramSolidIcon,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  tawk: TawkIcon,
  webchat: LiveChatIcon,
};

/** Other spellings the data and the UI use for the same channel. */
const ALIAS: Record<string, ChannelKey> = {
  gmail: "email",
  mail: "email",
  "e-mail": "email",
  text: "sms",
  "text message": "sms",
  call: "voice",
  calls: "voice",
  phone: "voice",
  twitter: "x",
  "live chat": "webchat",
  livechat: "webchat",
  live_chat: "webchat",
  "web chat": "webchat",
  web_chat: "webchat",
  widget: "webchat",
  "tawk.to": "tawk",
  tawkto: "tawk",
};

/** The channel for a loose value ("WhatsApp", "calls", "Live chat"), or null if it isn't one. */
export function toChannelKey(value: string | null | undefined): ChannelKey | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(GLYPH, v)) return v as ChannelKey;
  return Object.prototype.hasOwnProperty.call(ALIAS, v) ? ALIAS[v] : null;
}

/** One channel's icon as a plain component of just a className, with the colour built in. */
function bindGlyph(key: ChannelKey): ChannelGlyph {
  const Base = GLYPH[key];
  return function ChannelGlyphOf({ className }) {
    return <Base className={className} color={CHANNEL_COLOR[key]} />;
  };
}

/** Each channel's icon, ready to use where a component wants an icon type (the colour is built in). */
export const CHANNEL_GLYPH: Record<ChannelKey, ChannelGlyph> = {
  whatsapp: bindGlyph("whatsapp"),
  email: bindGlyph("email"),
  sms: bindGlyph("sms"),
  voice: bindGlyph("voice"),
  instagram: bindGlyph("instagram"),
  facebook: bindGlyph("facebook"),
  tiktok: bindGlyph("tiktok"),
  linkedin: bindGlyph("linkedin"),
  x: bindGlyph("x"),
  tawk: bindGlyph("tawk"),
  webchat: bindGlyph("webchat"),
};

export function ChannelIcon({
  channel,
  className,
  size,
  white,
}: {
  /** A channel key, or a loose name for one ("WhatsApp", "calls"). */
  readonly channel: string;
  readonly className?: string;
  /** Pixel size (width and height), for the mock screens that lay out in px. Otherwise use className. */
  readonly size?: number;
  /** Draw it all white (for a solid-blue selected pill) instead of in the channel colour. */
  readonly white?: boolean;
}) {
  const key = toChannelKey(channel);
  if (!key) return null;
  const Icon = GLYPH[key];
  if (white) {
    const knockout = key === "whatsapp" || key === "instagram" || key === "webchat";
    return knockout ? <Icon className={className} size={size} white /> : <Icon className={className} color="#fff" size={size} />;
  }
  return <Icon className={className} color={CHANNEL_COLOR[key]} size={size} />;
}
