import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

export interface GridProps extends ComponentProps<"div"> {
  /** 12: fixed spans set on each GridItem · auto: equal cards that wrap (min 240px). */
  columns?: 12 | "auto";
}

export interface GridItemProps extends ComponentProps<"div"> {
  /** Columns out of 12 from bp-md up; below it every item spans the full row. KPI rows are 4 × 3, a chart beside a list 8 + 4. */
  span?: 3 | 4 | 6 | 8 | 9 | 12;
  /** Columns out of 12 below bp-md. Default 12 (full row); 6 puts two side by side, e.g. a KPI row as 2 × 2. */
  mobileSpan?: 6 | 12;
}

/** Literal classes, so Tailwind sees each one. */
const SPAN = {
  3: "md:col-span-3",
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  9: "md:col-span-9",
  12: "md:col-span-12",
} as const;

/**
 * The page grid: 12 columns with one gutter (gap-grid). Columns flow from inline-start. Nest at most once.
 * Every item in a row is as tall as the tallest, and a single child stretches to fill it.
 */
export function Grid({ columns = 12, className, ...props }: GridProps) {
  return (
    <div
      {...props}
      className={cn(
        "grid gap-(--gap-grid)",
        columns === "auto" ? "grid-cols-[repeat(auto-fill,minmax(min(15rem,100%),1fr))]" : "grid-cols-12",
        className,
      )}
    />
  );
}

export function GridItem({ span = 12, mobileSpan = 12, className, ...props }: GridItemProps) {
  return (
    <div
      {...props}
      className={cn(
        mobileSpan === 6 ? "col-span-6" : "col-span-12",
        // Items in a row share its height; a lone child (a Card, a Tile) fills it, so no gap is left under it.
        "flex min-w-0 flex-col *:only:flex-1",
        SPAN[span],
        className,
      )}
    />
  );
}
