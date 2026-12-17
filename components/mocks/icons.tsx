import type { SVGProps } from "react";

import { AiMark } from "@/components/site/ai-mark";

/* Outline icons for the product mockups. The app draws its icons from Phosphor at the regular
   weight; these are drawn on a 24px grid with a 1.5 stroke, which is the same weight at 16px.
   They are not the app's exact glyphs, but they carry the same meaning and weight.

   Need one that is missing? Pass the path yourself: <MIcon d="M..." />. */

const PATHS = {
  // shell
  panel: "M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM9.5 5.5v13",
  "panel-right": "M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM14.5 5.5v13",
  grid: "M4.5 4.5h5.5v5.5H4.5zM14 4.5h5.5v5.5H14zM4.5 14H10v5.5H4.5zM14 14h5.5v5.5H14z",
  assistant: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 8.5a3.5 3.5 0 1 0 0 7",
  chats: "M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h9a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H9.5L6 15.8V13H5a1.5 1.5 0 0 1-1.5-1.5v-5ZM9.5 16.5a1.5 1.5 0 0 0 1.5 1.5h4.5l3 2.3V18h.5a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 20.5 10H18",
  "phone-call": "M7 3.8a1.4 1.4 0 0 1 1.4.85l1.1 2.6a1.4 1.4 0 0 1-.32 1.6l-.95.9a10.5 10.5 0 0 0 4.2 4.2l.9-.95a1.4 1.4 0 0 1 1.6-.32l2.6 1.1a1.4 1.4 0 0 1 .85 1.4v2.1a1.6 1.6 0 0 1-1.75 1.6C9.8 20.3 3.7 14.2 3.4 6.15A1.6 1.6 0 0 1 5 4.4h2ZM15 3.8a5.5 5.5 0 0 1 5.2 5.2M15 7.3a2 2 0 0 1 1.7 1.7",
  phone: "M7 3.8a1.4 1.4 0 0 1 1.4.85l1.1 2.6a1.4 1.4 0 0 1-.32 1.6l-.95.9a10.5 10.5 0 0 0 4.2 4.2l.9-.95a1.4 1.4 0 0 1 1.6-.32l2.6 1.1a1.4 1.4 0 0 1 .85 1.4v2.1a1.6 1.6 0 0 1-1.75 1.6C9.8 20.3 3.7 14.2 3.4 6.15A1.6 1.6 0 0 1 5 4.4h2Z",
  "chart-bar": "M4 20h16M7 16.5V12M12 16.5V6.5M17 16.5v-7",
  target: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  users: "M4 19c0-2.8 2.2-5 5-5s5 2.2 5 5M9 11.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5ZM15 6.5a3 3 0 0 1 0 5.5M20 19c0-2.2-1.3-4-3.5-4.6",
  "list-checks": "M3.5 6.5l1.5 1.5 2.5-3M3.5 12.5l1.5 1.5 2.5-3M3.5 18.5l1.5 1.5 2.5-3M11 7h9.5M11 13h9.5M11 19h9.5",
  layers: "M12 4l8 4-8 4-8-4 8-4ZM4 12l8 4 8-4M4 16l8 4 8-4",
  chat: "M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.5-1.1A8.5 8.5 0 1 0 12 3.5Z",
  calendar: "M5 6.5h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1ZM4 10.5h16M8 4v4M16 4v4",
  "file-text": "M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V4a.5.5 0 0 1 .5-.5ZM14 3.5v4h4M9 12.5h6M9 16h6",
  share: "M18 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 20.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1",
  megaphone: "M4 10v4l9 4V6l-9 4ZM13 7.5l5-2v13l-5-2M6 14v3.5c0 .8.7 1.5 1.5 1.5",
  send: "M20.5 3.5 3.5 10.5l6.5 2.5 2.5 6.5 8-16ZM10 13l4.5-4.5",
  layout: "M4.5 5h15v14h-15zM4.5 10h15M10 10v9",
  "contact-book": "M6 4h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8.5 16.5c.5-1.8 1.9-2.7 3.5-2.7s3 .9 3.5 2.7",
  binoculars: "M7 7h3v10H6a3 3 0 0 1-3-3v-1l2-6h2ZM17 7h-3v10h4a3 3 0 0 0 3-3v-1l-2-6h-2ZM10 11h4",
  bolt: "M13 2.5 5.5 13H11l-1 8.5L18.5 11H13l1-8.5Z",
  robot: "M12 3.5v3M7 8h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM9.5 13.5h.01M14.5 13.5h.01M9.5 16.5h5M3.5 12.5v3M20.5 12.5v3",
  "caret-down": "M6 9.5l6 6 6-6",
  "caret-right": "M9.5 6l6 6-6 6",
  "chevrons-updown": "M8 9.5l4-4 4 4M8 14.5l4 4 4-4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  speaker: "M4 9.5h3l4.5-4v13L7 14.5H4v-5ZM15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20a2 2 0 0 0 4 0",
  question: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM9.8 9.6a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.6M12 16.3h.01",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 13.5a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1h-.2a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h0a1.6 1.6 0 0 0 1-1.5v-.2a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v0a1.6 1.6 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z",
  // inbox
  tray: "M4 13h4l1.5 2.5h5L16 13h4M4 13l2.4-7h11.2L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5Z",
  "circle-dot": "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8L12 3.5Z",
  archive: "M4 5.5h16v4H4zM5.5 9.5V19h13V9.5M10 13h4",
  filter: "M4 7h16M7 12h10M10 17h4",
  mail: "M4 6.5h16v11H4v-11ZM4.5 7.5l7.5 5 7.5-5",
  sms: "M6 5h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 3v-3H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM8 10.5h.01M12 10.5h.01M16 10.5h.01",
  dots: "M12 6h.01M12 12h.01M12 18h.01",
  reply: "M9.5 7.5 4.5 12.5l5 5M4.5 12.5h9a6 6 0 0 1 6 6",
  sparkle: "M12 3.5c.6 3.4 1.9 4.7 5.3 5.3-3.4.6-4.7 1.9-5.3 5.3-.6-3.4-1.9-4.7-5.3-5.3 3.4-.6 4.7-1.9 5.3-5.3ZM18.5 14.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5Z",
  "check-double": "M2.5 12.5l4 4 8-9M10 15.5l1.5 1.5 8.5-9.5",
  note: "M6 4h9l4 4v12H6V4ZM9 11h6M9 14.5h6M9 18h3",
  paperclip: "M19 11.5l-7 7a4.5 4.5 0 0 1-6.4-6.4l8-8a3 3 0 0 1 4.2 4.2l-8 8a1.5 1.5 0 0 1-2.1-2.1l7-7",
  // leads
  upload: "M12 16V5M7.5 9.5 12 5l4.5 4.5M5 16v3h14v-3",
  download: "M12 5v11M7.5 12 12 16.5 16.5 12M5 19h14",
  list: "M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01",
  // ai conversations
  "arrow-left": "M19 12H5M11 6l-6 6 6 6",
  faders: "M4 8h7M15 8h5M11 5.5v5M4 16h3M11 16h9M7 13.5v5",
  pulse: "M3 12h4l2.5-6 4 12L16 12h5",
  // workflows
  info: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 11v5M12 8h.01",
  play: "M8 5.5v13l11-6.5-11-6.5Z",
  fit: "M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15",
  split: "M12 20v-7M12 13 6.5 7.5M12 13l5.5-5.5M6.5 7.5V11M6.5 7.5H10M17.5 7.5V11M17.5 7.5H14",
  trash: "M5 7h14M10 4h4M7 7l1 12.5h8L17 7M10 11v5M14 11v5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2",
  globe: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c2.5 2.6 3.8 5.4 3.8 8.5s-1.3 5.9-3.8 8.5c-2.5-2.6-3.8-5.4-3.8-8.5s1.3-5.9 3.8-8.5Z",
  x: "M6 6l12 12M18 6 6 18",
} as const;

export type MIconName = keyof typeof PATHS;

export function MIcon({
  name,
  d,
  size = 16,
  weight = 1.5,
  className,
  ...rest
}: {
  name?: MIconName;
  /** A raw path on a 24px grid, for an icon that is not in the set. */
  d?: string;
  size?: number;
  weight?: number;
} & Omit<SVGProps<SVGSVGElement>, "d">) {
  // Every AI icon is the SpeedIQ AI mark (solid), not a drawn outline.
  if (!d && (name === "sparkle" || name === "assistant" || name === "robot")) return <AiMark size={size} className={className} />;
  const path = d ?? (name ? PATHS[name] : "");
  // A dots icon is three round dots, so it needs a fat stroke to read as dots.
  const sw = name === "dots" ? 2.6 : weight;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      {...rest}
    >
      <path d={path} />
    </svg>
  );
}
