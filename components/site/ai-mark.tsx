import type { SVGProps } from "react";

/* The SpeedIQ AI mark, the "Soft six": a soft blob with six round bumps and two long vertical pill eyes.
   One solid colour (currentColor); the eyes are real holes. It stands in for every "AI" icon on the site
   (Icon "sparkle", and the mock icons "sparkle", "assistant" and "robot"), the same mark the product uses.
   Same geometry as the platform's components/icons/ai-mark.tsx. */
export const AI_MARK_D =
  "M20.73 12L20.9 12.58L21.02 13.19L21.09 13.81L21.1 14.44L21.03 15.07L20.89 15.68L20.68 16.28L20.4 16.85L20.05 17.38L19.64 17.86L19.17 18.29L18.66 18.66L18.11 18.97L17.54 19.22L16.96 19.42L16.37 19.56L15.94 20L15.48 20.41L14.98 20.78L14.44 21.1L13.86 21.35L13.26 21.54L12.63 21.66L12 21.7L11.37 21.66L10.74 21.54L10.14 21.35L9.56 21.1L9.02 20.78L8.52 20.41L8.06 20L7.64 19.56L7.04 19.42L6.46 19.22L5.89 18.97L5.34 18.66L4.83 18.29L4.36 17.86L3.95 17.38L3.6 16.85L3.32 16.28L3.11 15.68L2.97 15.07L2.9 14.44L2.91 13.81L2.98 13.19L3.1 12.58L3.27 12L3.1 11.42L2.98 10.81L2.91 10.19L2.9 9.56L2.97 8.93L3.11 8.32L3.32 7.72L3.6 7.15L3.95 6.62L4.36 6.14L4.83 5.71L5.34 5.34L5.89 5.03L6.46 4.78L7.04 4.58L7.63 4.44L8.06 4L8.52 3.59L9.02 3.22L9.56 2.9L10.14 2.65L10.74 2.46L11.37 2.34L12 2.3L12.63 2.34L13.26 2.46L13.86 2.65L14.44 2.9L14.98 3.22L15.48 3.59L15.94 4L16.37 4.44L16.96 4.58L17.54 4.78L18.11 5.03L18.66 5.34L19.17 5.71L19.64 6.14L20.05 6.62L20.4 7.15L20.68 7.72L20.89 8.32L21.03 8.93L21.1 9.56L21.09 10.19L21.02 10.81L20.9 11.42ZM7.75 10.45v2.9a1.15 1.15 0 0 0 2.3 0v-2.9a1.15 1.15 0 0 0 -2.3 0ZM13.95 10.45v2.9a1.15 1.15 0 0 0 2.3 0v-2.9a1.15 1.15 0 0 0 -2.3 0Z";

export function AiMark({ size, className, ...rest }: { size?: number | string } & Omit<SVGProps<SVGSVGElement>, "width" | "height" | "viewBox" | "fill" | "stroke" | "strokeWidth">) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" fillRule="evenodd" aria-hidden className={className} {...rest}>
      <path d={AI_MARK_D} />
    </svg>
  );
}
