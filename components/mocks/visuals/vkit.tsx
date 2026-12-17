import type { CSSProperties, ReactNode } from "react";

/* Building blocks for the illustrations ("visuals") that explain a feature on the marketing site.
   A visual is drawn at 640 x 560 straight on the flat blue, light or dark stage (see VisualStage).

   THE LOOK: clean, minimal, FLAT. A few white cards, a phone, a map or a simple diagram, and nothing
   else. No drop shadows, no borders or outlines, no halos, no gradients (the only gradient allowed is
   the button look: class `mock-btn-dark` or `mock-btn-light`). Separate things with flat fills (white
   on the stage, then #f4f5f7 / #e9edf2 inside a card), space and type weight, not lines. Use as few
   elements as will tell the story: if you can remove a label or a row and it still reads, remove it.
   Colours: ink #18181b, body #52525b, muted #71717a, blue #1d6bd8 / #0526d9, tints of those, zinc greys.
   Text 12px or more. Real-looking demo data, never real brands or people. Position with `absolute` and
   px values: the canvas is a fixed size that is scaled as a whole. */

/** A flat white card on the stage. */
export function VCard({
  children,
  className = "",
  style,
  radius = 18,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  radius?: number;
}) {
  return (
    <div className={`absolute bg-white ${className}`} style={{ borderRadius: radius, ...style }}>
      {children}
    </div>
  );
}

/** A flat phone: a white body and a light-grey screen (put white message bubbles on it). 250 x 500. */
export function Phone({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute rounded-[40px] bg-white p-[9px] ${className}`} style={{ width: 250, height: 500, ...style }}>
      <div className="relative h-full overflow-hidden rounded-[31px] bg-[#f4f5f7]">
        <span className="absolute left-1/2 top-[10px] z-10 h-[18px] w-[64px] -translate-x-1/2 rounded-full bg-white" />
        {children}
      </div>
    </div>
  );
}

/** A small rounded label. */
export function Tag({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-[3px] text-[12px] font-medium ${className}`} style={style}>
      {children}
    </span>
  );
}

/** A map pin, drawn with its tip at (x, y). Use inside an <svg>. */
export function Pin({ x, y, scale = 1, fill = "#1d6bd8" }: { x: number; y: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 C-4 -8 -12 -13 -12 -22 a12 12 0 1 1 24 0 C12 -13 4 -8 0 0Z" fill={fill} />
      <circle cx="0" cy="-22" r="4.6" fill="#fff" />
    </g>
  );
}
