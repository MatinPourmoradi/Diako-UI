import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { easingTokens, radiusTokens, shadowTokens, trackingTokens, typeStyles } from "./tokens.generated.ts";

/** tailwind-merge must know Diako's theme names, or it treats `text-label` (a size) and `text-primary` (a colour) as one group. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [...typeStyles],
      // "box" is the utility in globals.css that fits a box into the surface around it.
      radius: [...radiusTokens, "box"],
      shadow: [...shadowTokens],
      ease: [...easingTokens],
      tracking: [...trackingTokens],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts; the last class wins. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
