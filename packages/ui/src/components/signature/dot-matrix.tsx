import { useRef, type CSSProperties } from "react";
import { cn } from "../../lib/cn.ts";
import { useReveal } from "../../lib/motion.ts";

export interface DotMatrixProps {
  /** All units (up to ~100; beyond that use Progress). */
  total: number;
  /** Units used or done. */
  filled: number;
  /** The unit in progress, 1-based (e.g. today = day 12): lime with an ink ring. */
  current?: number;
  columns?: number;
  /** brand (violet) or ink fill; on an ink tile the dots switch to the gauge colours. */
  tone?: "brand" | "ink";
  /** Say the count, e.g. "12 of 30 days used". The number should also appear as text nearby. */
  "aria-label": string;
  className?: string;
}

/** Rule 7: a DotMatrix staggers at most 60 dots. */
const DOT_STAGGER_CAP = 60;

/**
 * A count shown as a field of dots: filled, current and remaining. Fills from inline-start, row by row;
 * the dots scale in one after another the first time it is seen.
 */
export function DotMatrix({
  total,
  filled,
  current,
  columns = 10,
  tone = "brand",
  "aria-label": ariaLabel,
  className,
}: DotMatrixProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { cap: DOT_STAGGER_CAP });
  const onColour = tone === "ink" ? "var(--chart-2)" : "var(--chart-1)";

  return (
    <div
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      data-reveal="pending"
      data-reveal-style="pop"
      // Dots grow with the box (10px up to 20px) and the field sits at the bottom of a tile.
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0.625rem, 1.25rem))` } as CSSProperties}
      className={cn("mt-auto grid w-full gap-1.5", className)}
    >
      {Array.from({ length: total }, (_, index) => {
        const unit = index + 1;
        const isCurrent = unit === current;
        return (
          <i
            key={unit}
            data-on={unit <= filled || undefined}
            data-now={isCurrent || undefined}
            style={{ "--dot-on-default": onColour } as CSSProperties}
            className={cn(
              "aspect-square w-full rounded-full bg-(--mark-off,var(--chart-bar-muted))",
              "data-on:bg-(--mark-on,var(--dot-on-default))",
              "data-now:bg-accent data-now:ring-2 data-now:ring-chart-2",
            )}
          />
        );
      })}
    </div>
  );
}
