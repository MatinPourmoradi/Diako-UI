import { useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useSize } from "./chart-kit.tsx";
import { formatPercent } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { useSeen } from "../../lib/motion.ts";

export interface ProgressRingProps {
  /** 0–100. Omit while loading: the ring spins (indeterminate). */
  value?: number;
  /** sm 40 · md 64 · lg 96. */
  /** sm 40 · md 64 · lg 96 · fill: grows to fill its box (a stretched card), at least 96px. */
  size?: "sm" | "md" | "lg" | "fill";
  tone?: "brand" | "ink" | "success" | "danger";
  /** In the centre. Default: the value as a locale percent. Pass null for none. */
  label?: ReactNode;
  /** What it measures ("Storage used"). */
  "aria-label": string;
  className?: string;
}

const SIZE = {
  sm: "size-10 text-[11px] font-semibold",
  md: "size-16 text-body-sm font-semibold",
  lg: "size-24 text-[20px] font-medium",
  fill: "font-medium",
};
const TONE = {
  brand: "stroke-progress-fill",
  ink: "stroke-inverse",
  success: "stroke-chart-positive",
  danger: "stroke-danger",
};
const RADIUS = 15.9;

/**
 * Circular progress with the value in the centre. Fills clockwise from 12 o'clock in both directions and eases
 * to new values; draws in the first time it is seen. role="progressbar".
 */
export function ProgressRing({
  value,
  size = "md",
  tone = "brand",
  label,
  "aria-label": ariaLabel,
  className,
}: ProgressRingProps) {
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const indeterminate = value === undefined;
  const clamped = Math.min(100, Math.max(0, value ?? 0));
  const text = formatPercent(clamped, locale, { maximumFractionDigits: 0 });
  const shown = label === undefined ? (indeterminate ? null : text) : label;

  // fill: the box takes the spare room; the ring, out of flow, is as big as the box's shorter side.
  const [boxWidth, boxHeight] = useSize(boxRef, 96);
  const fillSize = Math.round(Math.min(240, Math.max(96, Math.min(boxWidth, boxHeight))));
  const fill = size === "fill";

  const ring = (
    <div
      ref={ref}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : clamped}
      aria-valuetext={indeterminate ? undefined : text}
      className={cn(
        "relative inline-grid shrink-0 place-items-center text-primary",
        SIZE[size],
        !fill && className,
      )}
      style={fill ? { width: fillSize, height: fillSize, fontSize: fillSize * 0.2 } : undefined}
    >
      <svg
        aria-hidden
        viewBox="0 0 36 36"
        className={cn(
          "absolute inset-0 size-full -rotate-90",
          indeterminate && "animate-spin-ring motion-reduce:animate-none",
        )}
      >
        <circle cx="18" cy="18" r={RADIUS} fill="none" strokeWidth={3.5} className="stroke-progress-track" />
        <circle
          cx="18"
          cy="18"
          r={RADIUS}
          fill="none"
          strokeWidth={3.5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={indeterminate ? 75 : 100 - (seen ? clamped : 0)}
          className={cn(
            TONE[tone],
            "transition-[stroke-dashoffset] duration-(--duration-slower) ease-standard motion-reduce:transition-none",
          )}
        />
      </svg>
      {shown !== null && <span className="relative tabular-nums">{shown}</span>}
    </div>
  );

  if (!fill) return ring;
  return (
    <div ref={boxRef} className={cn("relative min-h-24 min-w-24 flex-1", className)}>
      <div className="absolute inset-0 grid place-items-center">{ring}</div>
    </div>
  );
}
