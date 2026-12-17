import type { ComponentType } from "react";

/** One product mockup, registered under the path of the screenshot it replaces (or `visual:<name>`). */
export interface MockEntry {
  Component: ComponentType;
  /** Spoken description, for screen readers. */
  label: string;
  /**
   * "screen" (default): a copy of an app page, drawn inside a browser window on the stage.
   * "visual": an illustration that explains a feature, drawn straight on the stage with no window.
   */
  kind?: "screen" | "visual";
  /** Visuals only: the canvas the illustration is drawn on, when it is not the default 640 x 560 (a wide one, or a card that should fill its stage). */
  size?: { w: number; h: number };
  /**
   * Screens only. How far the mock is enlarged inside a small window (a multiple of the window's width)
   * and which point of it (0..1 of its own size) sits at the window's top-left. A mock always uses these,
   * never the crop that was set for the old image. The mock is laid out at 1600 x 1000; a window usually
   * shows its main content, so start just past the sidebar (x: 0.14) and below the top bar (y: 0.056).
   */
  zoom?: number;
  start?: { x: number; y: number };
}
