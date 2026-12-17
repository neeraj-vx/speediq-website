import type { CSSProperties } from "react";

/* The decoration on the flat stages, in two layers: a slow-moving mesh gradient (soft blobs of the
   stage's own colour that drift and turn) and, over it, faint line patterns (straight, curved and
   circular strokes). Both are drawn in CSS (see .stage-mesh and .stage-pattern in globals.css) and
   both are decorative. Each tone has its own colours: the mesh never mixes one tone into another.
   The parent must be `relative isolate overflow-hidden`. */

export type PatternKind = "circles" | "arcs" | "waves" | "lines" | "fan";
export type PatternTone = "blue" | "light" | "dark" | "lime";

const ORDER: PatternKind[] = ["circles", "waves", "arcs", "lines", "fan"];

/** The i-th pattern in a repeating order, so neighbouring stages differ. */
export const patternAt = (i: number): PatternKind => ORDER[((i % ORDER.length) + ORDER.length) % ORDER.length];

/** The pattern a tone gets when the caller does not pick one. */
export const defaultPattern: Record<PatternTone, PatternKind> = { blue: "circles", light: "waves", dark: "arcs", lime: "fan" };

/** The drifting mesh gradient under the lines. Off for now (flat colours); flip to bring it back. */
const MESH = false;

export function StagePattern({ kind, tone, mesh = MESH }: { kind: PatternKind; tone: PatternTone; mesh?: boolean }) {
  // Each pattern kind starts its mesh at a different point in the loop, so side-by-side tiles never move in step.
  const offset = ORDER.indexOf(kind);
  return (
    <>
      {mesh ? <span aria-hidden className={`stage-mesh mesh-on-${tone}`} style={{ "--md": `${offset * -5}s` } as CSSProperties} /> : null}
      <span aria-hidden className={`stage-pattern pat-${kind} pat-on-${tone}`} />
    </>
  );
}
