import type { CSSProperties, ReactNode } from "react";

/* Shared bits for the "Run" illustrations (call card, automation recipe, routing, scoreboard, masked
   contact). They follow the rules written at the top of vkit.tsx: flat white cards, flat fills inside,
   no shadows, outlines or gradients. */

/** The few colours these illustrations use. */
export const C = {
  ink: "#18181b",
  body: "#52525b",
  muted: "#71717a",
  faint: "#a1a1aa",
  blue: "#1d6bd8",
  deep: "#0526d9",
  tint: "#e8f0fc",
  /** The flat grey inside a white card. */
  fill: "#f4f5f7",
  fill2: "#e9edf2",
  /** Thin connector lines. */
  line: "#c3c9d3",
} as const;

/** Icon paths on the 24px grid that the shared icon set does not have. Pass to <MIcon d=... />. */
export const P = {
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  micOff: "M12 3.5a3 3 0 0 1 3 3V11a3 3 0 0 1-6 0V6.5a3 3 0 0 1 3-3ZM6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20M4.5 4.5l15 15",
  /** Nine dots; draw with a heavy weight (3.4) so they read as dots. */
  keypad: "M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01",
  eyeOff: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM4.5 4.5l15 15",
  repeat: "M17 3.5l3 3-3 3M4 11V9.5a3 3 0 0 1 3-3h13M7 20.5l-3-3 3-3M20 13v1.5a3 3 0 0 1-3 3H4",
} as const;

/** A flat rounded tile that holds an icon. */
export function Tile({
  children,
  bg = C.fill,
  size = 40,
  radius = 12,
  className = "",
  style,
}: {
  children: ReactNode;
  bg?: string;
  size?: number;
  radius?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className}`} style={{ width: size, height: size, borderRadius: radius, background: bg, ...style }}>
      {children}
    </span>
  );
}
