import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useSeen } from "../../lib/motion.ts";

export interface SparklineProps {
  /** Oldest first. Two values or more. */
  data: number[];
  /** series: chart-1 · positive / negative: the trend's meaning · muted: context lines. */
  tone?: "series" | "positive" | "negative" | "muted";
  /** md 96×28 · lg 160×40. */
  size?: "md" | "lg";
  /** One-line summary ("Revenue up 12% over 30 days"). Omit when the number sits beside it: it is then decorative. */
  "aria-label"?: string;
  className?: string;
}

const SIZE = { md: { w: 96, h: 28 }, lg: { w: 160, h: 40 } } as const;
const TONE = {
  series: "stroke-chart-1 fill-chart-1",
  positive: "stroke-chart-positive fill-chart-positive",
  negative: "stroke-chart-negative fill-chart-negative",
  muted: "stroke-chart-line-muted fill-chart-line-muted",
} as const;
/** Room for the 2px stroke and the end dot. */
const PAD = 3;

/**
 * A word-sized line chart with no axes, ending in a dot at the latest value. Draws in once when first seen.
 * SVG coordinates are physical, so time runs left to right in RTL panels too. Never the only carrier of the value.
 */
export function Sparkline({
  data,
  tone = "series",
  size = "md",
  "aria-label": ariaLabel,
  className,
}: SparklineProps) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useSeen(ref);
  const { w, h } = SIZE[size];
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const points = data.map((value, index) => [
    PAD + (index / Math.max(1, data.length - 1)) * (w - PAD * 2),
    // A flat series sits in the middle instead of on the floor.
    max === min ? h / 2 : PAD + (1 - (value - min) / span) * (h - PAD * 2),
  ]);
  const d = points.map(([x, y], index) => `${index ? "L" : "M"}${x?.toFixed(1)} ${y?.toFixed(1)}`).join(" ");
  const end = points.at(-1);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={cn("inline-block shrink-0 overflow-visible align-middle", TONE[tone], className)}
    >
      {data.length > 1 && (
        <path
          d={d}
          pathLength={1}
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={seen ? 0 : 1}
          className="transition-[stroke-dashoffset] duration-(--duration-slower) ease-standard motion-reduce:transition-none"
        />
      )}
      {end && (
        <circle
          cx={end[0]}
          cy={end[1]}
          r={size === "lg" ? 3 : 2.5}
          stroke="none"
          className={cn(
            "transition-opacity duration-(--duration-base) motion-reduce:transition-none",
            seen ? "opacity-100 delay-(--duration-slower)" : "opacity-0",
          )}
        />
      )}
    </svg>
  );
}
