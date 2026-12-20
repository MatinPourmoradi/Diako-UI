import { useId } from "react";
import { cn } from "../../lib/cn.ts";
import { formatPercent } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { shimmerClass } from "./skeleton.tsx";

export interface ProgressProps {
  /** 0–100, or null while the amount is unknown (indeterminate). */
  value: number | null;
  tone?: "brand" | "ink" | "success" | "danger";
  /** md 6px · lg 10px */
  size?: "md" | "lg";
  /** Visible label above the bar; also its accessible name. */
  label?: string;
  /** Shows the percentage (locale digits) at inline-end of the label row. */
  showValue?: boolean;
  /** Accessible name when there is no visible label. */
  "aria-label"?: string;
  className?: string;
}

const FILL = {
  brand: "bg-progress-fill",
  ink: "bg-inverse",
  success: "bg-chart-positive",
  danger: "bg-danger",
} as const;

/**
 * A rounded bar for completion or share of a total. The fill is full width and scaled with scaleX from
 * inline-start (never animating width); while the amount is unknown the track shimmers instead.
 */
export function Progress({
  value,
  tone = "brand",
  size = "md",
  label,
  showValue = false,
  "aria-label": ariaLabel,
  className,
}: ProgressProps) {
  const locale = useLocale();
  const labelId = useId();
  const clamped = value === null ? null : Math.min(100, Math.max(0, value));

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      {(label || (showValue && clamped !== null)) && (
        <div className="flex items-baseline justify-between gap-3 text-body-sm">
          {label && (
            <span id={labelId} className="text-secondary">
              {label}
            </span>
          )}
          {showValue && clamped !== null && (
            <span className="font-medium text-primary tabular-nums">{formatPercent(clamped, locale)}</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped ?? undefined}
        aria-valuetext={clamped === null ? undefined : formatPercent(clamped, locale)}
        className={cn(
          "w-full overflow-hidden rounded-full bg-progress-track",
          size === "md" ? "h-(--progress-height)" : "h-2.5",
          clamped === null && shimmerClass,
        )}
      >
        {clamped !== null && (
          <div
            style={{ scale: `${clamped / 100} 1` }}
            className={cn(
              "h-full w-full origin-left rounded-full transition-[scale] duration-(--duration-slow) ease-standard rtl:origin-right",
              FILL[tone],
            )}
          />
        )}
      </div>
    </div>
  );
}
