import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useSize } from "./chart-kit.tsx";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { useSeen } from "../../lib/motion.ts";

const TEXT = {
  en: {
    stateLabels: { normal: "Healthy", warning: "Warning", danger: "Critical" },
  },
  fa: {
    stateLabels: { normal: "سالم", warning: "هشدار", danger: "بحرانی" },
  },
};

export type GaugeState = "normal" | "warning" | "danger";

export interface GaugeProps {
  value: number;
  min?: number;
  max?: number;
  /** What it measures ("Capacity"); shown under the number. */
  label: string;
  /**
   * Where the tone changes. Higher is worse when danger > warning (utilisation); lower is worse when
   * danger < warning (compliance, SLA).
   */
  thresholds?: { warning?: number; danger?: number };
  /** Default: locale number with a % sign when the range is 0–100. */
  formatValue?: (value: number) => string;
  /** The word for each state, always shown and read with the value. */
  stateLabels?: Record<GaugeState, string>;
  className?: string;
}

const TONE: Record<GaugeState, { stroke: string; text: string }> = {
  normal: { stroke: "stroke-chart-1", text: "text-muted" },
  warning: { stroke: "stroke-warning", text: "text-warning-ink" },
  danger: { stroke: "stroke-danger", text: "text-danger-ink" },
};

/** Which threshold the value has crossed, in whichever direction is worse. */
function stateOf(value: number, { warning, danger }: NonNullable<GaugeProps["thresholds"]>): GaugeState {
  const lowerIsWorse = warning !== undefined && danger !== undefined ? danger < warning : false;
  const crossed = (limit?: number) => limit !== undefined && (lowerIsWorse ? value <= limit : value >= limit);
  if (crossed(danger)) return "danger";
  if (crossed(warning)) return "warning";
  return "normal";
}

/**
 * A half ring showing one value against a known range, with the number and a state word underneath. The arc
 * fills left to right in every locale (a dial, not text) and sweeps in when first seen. role="meter". To
 * compare several values use bars, not a row of gauges.
 */
export function Gauge({
  value,
  min = 0,
  max = 100,
  label,
  thresholds = {},
  formatValue,
  stateLabels,
  className,
}: GaugeProps) {
  const texts = useText(TEXT);
  stateLabels ??= texts.stateLabels;
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const clamped = Math.min(max, Math.max(min, value));
  const share = ((clamped - min) / (max - min || 1)) * 100;
  const state = stateOf(value, thresholds);
  const text = formatValue
    ? formatValue(value)
    : min === 0 && max === 100
      ? formatNumber(value / 100, locale, { style: "percent", maximumFractionDigits: 0 })
      : formatNumber(value, locale);

  // The box takes spare room (a stretched card); the gauge, out of flow, keeps its 200:108 arc and grows
  // to fit the box, from 220px up to 400px wide. The box states that least width as its own, or a parent that
  // fits its content would close up around nothing.
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxWidth, boxHeight] = useSize(boxRef, 220);
  const gaugeWidth = Math.round(Math.min(400, Math.max(220, Math.min(boxWidth, (boxHeight - 8) * 1.6))));
  const big = gaugeWidth >= 300;

  return (
    <div
      ref={boxRef}
      className={cn("relative min-h-36 flex-1 contain-inline-size", className)}
      style={{ containIntrinsicInlineSize: 220 }}
    >
      <div className="absolute inset-0 grid place-items-center">
        <div
          ref={ref}
          role="meter"
          aria-label={label}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={`${text}, ${stateLabels[state]}`}
          className="relative grid max-w-full justify-items-center"
          style={{ width: gaugeWidth }}
        >
          <svg aria-hidden viewBox="0 0 200 108" className="h-auto w-full overflow-visible">
            <path
              d="M 12 100 A 88 88 0 0 1 188 100"
              fill="none"
              strokeWidth={12}
              strokeLinecap="round"
              className="stroke-progress-track"
            />
            <path
              d="M 12 100 A 88 88 0 0 1 188 100"
              fill="none"
              strokeWidth={12}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 - (seen ? share : 0)}
              className={cn(
                TONE[state].stroke,
                "transition-[stroke-dashoffset,stroke] duration-(--duration-slower) ease-expo motion-reduce:transition-none",
              )}
            />
          </svg>
          <div className="absolute bottom-0 grid justify-items-center">
            <b
              className={cn(
                big ? "text-display-lg" : "text-display-md",
                "font-medium text-primary tabular-nums rtl:proportional-nums rtl:tracking-normal",
              )}
            >
              {text}
            </b>
            <span className="text-caption text-muted">
              {label} · <span className={cn("font-medium", TONE[state].text)}>{stateLabels[state]}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
