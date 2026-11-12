import { useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useReveal } from "../../lib/motion.ts";

export interface BentoGridProps extends ComponentProps<"div"> {
  /** Staggered entrance the first time the grid is seen. Default true. */
  reveal?: boolean;
}

type ColSpan = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12;

export interface BentoItemProps extends ComponentProps<"div"> {
  /** Columns of 12 from lg up. Below lg every item spans 6, below sm 12. */
  colSpan?: ColSpan;
  /** Rows of `tile-row` (132px minimum) from sm up. */
  rowSpan?: 1 | 2 | 3;
  children: ReactNode;
}

// Full class names, so Tailwind finds them.
const COL: Record<ColSpan, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  12: "lg:col-span-12",
};
const ROW = { 1: "", 2: "sm:row-span-2", 3: "sm:row-span-3" } as const;

/**
 * The signature dashboard layout: borderless tiles of mixed sizes packed on the canvas, 12px apart.
 * `dense` packing fills gaps; DOM order stays the reading order on small screens.
 */
export function BentoGrid({ reveal = true, className, ...props }: BentoGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { enabled: reveal });
  return (
    <div
      {...props}
      ref={ref}
      data-reveal={reveal ? "pending" : undefined}
      className={cn(
        "grid grid-flow-dense auto-rows-[minmax(var(--tile-row),auto)] grid-cols-12 gap-(--gap-bento) p-(--gap-bento)",
        "rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas",
        className,
      )}
    />
  );
}

/** One cell of a BentoGrid; its child (usually a Tile) fills it. */
export function BentoItem({ colSpan = 4, rowSpan = 1, className, ...props }: BentoItemProps) {
  return (
    <div
      {...props}
      className={cn("col-span-12 flex min-w-0 *:flex-1 sm:col-span-6", COL[colSpan], ROW[rowSpan], className)}
    />
  );
}
