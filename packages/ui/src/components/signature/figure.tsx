import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { useCountUp } from "../../lib/motion.ts";

export interface FigureProps {
  /**
   * A number is formatted for the locale and can count up; a string is shown as it is (already formatted).
   */
  value: number | string;
  /** Number formatting for a numeric value (e.g. { maximumFractionDigits: 1 }). */
  format?: Intl.NumberFormatOptions;
  /** The tinted part: currency, %, min, days. In Persian, write it as a word ("دقیقه"). */
  unit?: string;
  unitPosition?: "before" | "after";
  /** A smaller muted unit after the value ("/ mo"). */
  secondary?: string;
  /** md 28 · lg 40 · xl 56 · hero 72 (the one headline figure of a dashboard) */
  size?: "md" | "lg" | "xl" | "hero";
  /** Count up from 0 the first time it is seen (numeric values only). */
  animate?: boolean;
  /** Read as one phrase, e.g. "1,395 authorized runs". Defaults to the visible text. */
  "aria-label"?: string;
  className?: string;
}

const SIZE = {
  md: "text-stat",
  lg: "text-display-md",
  xl: "text-display-lg",
  hero: "text-display-xl",
} as const;

/**
 * The Diako figure signature: digits in text-primary, only the unit tinted (unit-accent; the tile tone can
 * re-point it through --figure-unit). Tabular digits keep the width steady while counting.
 */
export function Figure({
  value,
  format,
  unit,
  unitPosition = "after",
  secondary,
  size = "md",
  animate = false,
  "aria-label": ariaLabel,
  className,
}: FigureProps) {
  const locale = useLocale();
  const digitsRef = useRef<HTMLSpanElement>(null);
  const isNumber = typeof value === "number";
  const text = isNumber ? formatNumber(value, locale, format) : value;
  // A numeric value is written by useCountUp (whole numbers while counting, the exact value at rest).
  // NaN, not 0, for a string: a later change to the number 0 must count as a new value.
  useCountUp(digitsRef, isNumber ? value : NaN, {
    enabled: isNumber && animate,
    format: (n) => formatNumber(n === value ? n : Math.round(n), locale, format),
  });

  const unitNode = unit && <span className="text-(--figure-unit,var(--unit-accent))">{unit}</span>;
  const spoken =
    ariaLabel ??
    [unitPosition === "before" ? unit : "", text, unitPosition === "after" ? unit : "", secondary]
      .filter(Boolean)
      .join(" ");

  return (
    <span className={cn("inline-flex font-medium tabular-nums rtl:proportional-nums", SIZE[size], className)}>
      <span aria-hidden className="inline-flex items-baseline gap-[0.18em]">
        {unitPosition === "before" && unitNode}
        {isNumber ? <span ref={digitsRef} /> : <span>{text}</span>}
        {unitPosition === "after" && unitNode}
        {secondary && <span className="text-[0.5em] tracking-normal text-muted">{secondary}</span>}
      </span>
      <span className="sr-only">{spoken}</span>
    </span>
  );
}
