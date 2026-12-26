import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useReveal } from "../../lib/motion.ts";

export interface WaveBarsProps {
  /** 12–32 bars. Shares (0–1) are drawn as given; any other numbers (counts, money) are scaled to the largest. */
  data: number[];
  /** Bars in the highlight colour: a list of indices or a range. */
  highlight?: number[] | { from: number; to: number };
  /** Native tooltip per bar, e.g. (v, i) => `${i + 1} May: ${v * 100} runs`. */
  formatValue?: (value: number, index: number) => string;
  /** A one-line summary; the related figure should also be text beside it. */
  "aria-label": string;
  className?: string;
}

const isHighlighted = (index: number, highlight: WaveBarsProps["highlight"]) =>
  Array.isArray(highlight)
    ? highlight.includes(index)
    : highlight !== undefined && index >= highlight.from && index <= highlight.to;

/** Rule 7: dense marks stagger at most 60 siblings. */
const BAR_STAGGER_CAP = 60;

/**
 * Activity rhythm as thin rounded bars on a midline. Time always runs left to right. Bars grow from the
 * midline the first time they are seen; hover only changes colour (never the size).
 */
export function WaveBars({
  data,
  highlight,
  formatValue,
  "aria-label": ariaLabel,
  className,
}: WaveBarsProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { cap: BAR_STAGGER_CAP });
  // Raw counts would all clip to full height; scale them to the tallest bar instead.
  const peak = Math.max(...data);
  const scale = peak > 1 ? peak : 1;
  return (
    <div
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      dir="ltr"
      data-reveal="pending"
      data-reveal-style="grow"
      // A grid, not a flex row: its row has a height the bars can be a share of, also where nothing else sets one,
      // and its columns are as wide as the bars when the parent fits its content.
      className={cn(
        "grid flex-1 auto-cols-[minmax(0,0.5rem)] grid-flow-col grid-rows-[minmax(4.5rem,1fr)] items-center justify-between gap-1.25",
        className,
      )}
    >
      {data.map((value, index) => (
        <i
          key={index}
          title={formatValue?.(value, index)}
          data-on={isHighlighted(index, highlight) || undefined}
          style={{ blockSize: `${Math.max(0.08, Math.min(1, value / scale)) * 100}%` }}
          className={cn(
            "rounded-full bg-(--mark-off,var(--chart-bar-muted))",
            "transition-colors duration-(--duration-fast) hover:bg-(--mark-on,var(--chart-1))",
            "data-on:bg-(--mark-on,var(--chart-1))",
          )}
        />
      ))}
    </div>
  );
}
