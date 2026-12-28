import { useRef, useState } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber, formatPercent } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { useSeen } from "../../lib/motion.ts";
import { MAX_SERIES, SERIES, useSize } from "./chart-kit.tsx";

const TEXT = {
  en: {
    otherLabel: "Other",
  },
  fa: {
    otherLabel: "سایر",
  },
};

export interface DonutChartPart {
  id: string;
  label: string;
  value: number;
}

export interface DonutChartProps {
  parts: DonutChartPart[];
  /** The whole, already formatted for the locale ("12,480"). */
  total: string;
  /** Under the total ("Sessions"). */
  totalLabel: string;
  /** Parts shown before the rest folds into “Other”. At most 5 (the default). */
  maxParts?: number;
  /** Label of the folded remainder. Default "Other". */
  otherLabel?: string;
  formatValue?: (value: number) => string;
  /** The least ring size: "small" 120px, default 168px. The ring grows into spare room (a stretched card). */
  size?: "default" | "small";
  /** One-line summary of the shares. */
  "aria-label": string;
  className?: string;
}

const MUTED = { stroke: "stroke-chart-bar-muted", bg: "bg-chart-bar-muted" };

/**
 * A ring split into up to five parts, with the total in the centre and a list of values beside it. The ring
 * starts at 12 o'clock and runs clockwise in every direction; parts sweep in the first time it is seen.
 * Hovering a part or its row fades the others and shows that part's value in the centre. The legend sits
 * beside the ring when there is room and below it otherwise; the ring grows to use a taller box.
 */
export function DonutChart({
  parts: allParts,
  total,
  totalLabel,
  maxParts = MAX_SERIES,
  otherLabel,
  formatValue,
  size = "default",
  "aria-label": ariaLabel,
  className,
}: DonutChartProps) {
  const texts = useText(TEXT);
  otherLabel ??= texts.otherLabel;
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const [active, setActive] = useState<string | null>(null);
  const fmt = formatValue ?? ((v: number) => formatNumber(v, locale));

  // Keep the largest parts (in their given order, so colours follow the entity) and fold the rest.
  const limit = Math.max(1, Math.min(maxParts, MAX_SERIES));
  let parts = allParts.map((p) => ({ ...p, other: false }));
  if (parts.length > limit) {
    const kept = new Set(
      [...allParts]
        .sort((a, b) => b.value - a.value)
        .slice(0, limit - 1)
        .map((p) => p.id),
    );
    const rest = allParts.filter((p) => !kept.has(p.id)).reduce((sum, p) => sum + p.value, 0);
    parts = [
      ...parts.filter((p) => kept.has(p.id)),
      { id: "__other", label: otherLabel, value: rest, other: true },
    ];
  }
  const sum = parts.reduce((s, p) => s + Math.max(0, p.value), 0);
  const colourOf = (index: number, other: boolean) => (other ? MUTED : (SERIES[index] ?? SERIES[0]));

  // The least ring; it grows into the room the parent gives (beside the legend, or above it when narrow).
  const minBox = size === "small" ? 120 : 168;
  const [width, height] = useSize(ref, 360);
  const legendHeight = parts.length * 28;
  const beside = width >= minBox + 32 + 200;
  const minHeight = beside ? Math.max(minBox, legendHeight) : minBox + 16 + legendHeight;
  const room = beside ? Math.min(height, width - 32 - 220) : Math.min(width, height - 16 - legendHeight);
  const box = Math.round(Math.min(beside ? 280 : 240, Math.max(minBox, room)));
  const stroke = ((size === "small" ? 14 : 20) * box) / minBox;
  const r = (box - stroke) / 2;
  // A 2px surface gap between parts, in pathLength (100) units.
  const gap = parts.length > 1 ? (2 / (2 * Math.PI * r)) * 100 : 0;

  const shares = parts.map((part) => (sum > 0 ? (Math.max(0, part.value) / sum) * 100 : 0));
  const arcs = parts.map((part, index) => {
    const share = shares[index] ?? 0;
    const from = shares.slice(0, index).reduce((total, s) => total + s, 0);
    return { part, index, share, start: from, length: Math.max(0, share - gap) };
  });
  const focus = arcs.find((a) => a.part.id === active);

  return (
    // The box takes its least height from the content and grows with the parent; the drawing sits out of
    // flow, so a larger ring never props the box open (it can shrink again). In a parent that fits its content the
    // box is as wide as the ring with its list beside it, and gives way down to the list's own width.
    <div
      ref={ref}
      className={cn("relative min-h-0 min-w-50 flex-1 contain-inline-size", className)}
      style={{ minHeight, containIntrinsicInlineSize: minBox + 32 + 200 }}
    >
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center gap-x-8 gap-y-4",
          beside ? "flex-row" : "flex-col",
        )}
      >
        <div
          role="img"
          aria-label={ariaLabel}
          className="relative shrink-0"
          style={{ width: box, height: box }}
        >
          <svg width={box} height={box} className="block -rotate-90">
            <circle
              cx={box / 2}
              cy={box / 2}
              r={r}
              fill="none"
              strokeWidth={stroke}
              className="stroke-chart-grid"
            />
            {arcs.map(({ part, index, length, start: from }) => (
              <circle
                key={part.id}
                cx={box / 2}
                cy={box / 2}
                r={r}
                fill="none"
                pathLength={100}
                strokeWidth={stroke}
                onPointerEnter={() => setActive(part.id)}
                onPointerLeave={() => setActive(null)}
                style={{
                  strokeDasharray: `${seen ? length : 0} 100`,
                  strokeDashoffset: seen ? -from : 0,
                }}
                className={cn(
                  colourOf(index, part.other).stroke,
                  "transition-[stroke-dasharray,stroke-dashoffset,opacity] duration-(--duration-slower) ease-standard motion-reduce:transition-none",
                  active && active !== part.id && "opacity-40",
                )}
              />
            ))}
          </svg>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 grid place-content-center text-center"
          >
            <span
              className={cn(
                "font-medium text-primary tabular-nums rtl:proportional-nums",
                size === "small" ? "text-stat-sm" : "text-stat",
              )}
            >
              {focus ? fmt(focus.part.value) : total}
            </span>
            <span className="max-w-24 truncate text-caption text-muted">
              {focus ? focus.part.label : totalLabel}
            </span>
          </div>
        </div>
        <ul
          className={cn(
            "m-0 grid list-none gap-2 p-0 text-body-sm",
            beside ? "max-w-80 min-w-40 flex-1" : "w-full",
          )}
        >
          {arcs.map(({ part, index, share }) => (
            <li
              key={part.id}
              onPointerEnter={() => setActive(part.id)}
              onPointerLeave={() => setActive(null)}
              className={cn(
                "flex items-center gap-2 transition-opacity duration-(--duration-fast)",
                active && active !== part.id && "opacity-40",
              )}
            >
              <span
                aria-hidden
                className={cn("size-2.5 shrink-0 rounded-[3px]", colourOf(index, part.other).bg)}
              />
              <span className="min-w-0 flex-1 truncate text-secondary">{part.label}</span>
              <span className="font-medium text-primary tabular-nums">{fmt(part.value)}</span>
              <span className="w-12 text-end text-caption text-muted tabular-nums">
                {formatPercent(share, locale, { maximumFractionDigits: 0 })}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
