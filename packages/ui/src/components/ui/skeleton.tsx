import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../../lib/cn.ts";

export interface SkeletonProps extends Omit<ComponentProps<"span">, "children"> {
  shape?: "line" | "title" | "circle" | "block";
  /** A CSS length or px number; defaults per shape. */
  width?: string | number;
  height?: string | number;
}

const SHAPE = {
  line: "h-3 w-full rounded-full",
  title: "h-5 w-2/5 rounded-full",
  circle: "size-10 rounded-full",
  block: "h-24 w-full rounded-card",
} as const;

const length = (value: string | number | undefined) => (typeof value === "number" ? `${value}px` : value);

/** The shimmer band that crosses a placeholder toward inline-end (transform only; an allowed loop). */
export const shimmerClass =
  "relative overflow-hidden after:absolute after:inset-0 after:animate-shimmer " +
  "after:bg-[linear-gradient(90deg,transparent,var(--skeleton-shine),transparent)]";

/**
 * A placeholder in the shape of loading content, for loads longer than ~300ms. Lay skeletons out like the
 * real content, and put aria-busy="true" on their container; the skeletons themselves are hidden from
 * assistive tech. Under reduced motion the shimmer stops.
 */
export function Skeleton({ shape = "line", width, height, className, style, ...props }: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden
      style={{ inlineSize: length(width), blockSize: length(height), ...style } as CSSProperties}
      className={cn("block shrink-0 bg-skeleton-base", shimmerClass, SHAPE[shape], className)}
    />
  );
}
