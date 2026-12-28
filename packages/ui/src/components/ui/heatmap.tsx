import { useRef, useState } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { ChartFrame, ChartTooltip, labelStep, useWidth, CHART_TEXT } from "./chart-kit.tsx";

const TEXT = {
  en: {
    ...CHART_TEXT.en,
    lessLabel: "Less",
    moreLabel: "More",
  },
  fa: {
    ...CHART_TEXT.fa,
    lessLabel: "کمتر",
    moreLabel: "بیشتر",
  },
};

export interface HeatmapProps {
  /** Row labels, top to bottom ("Mon"…). */
  rows: string[];
  /** Column labels ("00"…"23"); they run left to right in every locale. */
  columns: string[];
  /** values[row][column]. Zero or missing reads as “none”. */
  values: number[][];
  /** The value that gets the darkest step. Default: the largest value. */
  max?: number;
  formatValue?: (value: number) => string;
  /** Scale labels at both ends. Default "Less" / "More". */
  lessLabel?: string;
  moreLabel?: string;
  /** One-line summary ("Busiest on weekday mornings"). */
  "aria-label": string;
  tableLabel?: string;
  chartLabel?: string;
  className?: string;
}

/** Step 0 is “none”; 1–5 are one violet ramp, light to dark, so the steps survive greyscale. */
const STEPS = [
  "bg-sunken",
  "bg-chart-seq-1",
  "bg-chart-seq-2",
  "bg-chart-seq-3",
  "bg-chart-seq-4",
  "bg-chart-seq-5",
] as const;

/** Room for the row labels, guessed from the longest: "Mon" and "پنج‌شنبه" need very different widths. */
const labelRoom = (rows: string[]) =>
  Math.min(96, Math.max(40, Math.max(0, ...rows.map((row) => row.length)) * 7 + 6));

/**
 * A grid of cells whose tint shows intensity across two dimensions: activity by weekday and hour, a usage
 * calendar, a cohort table. Hovering a cell outlines it and shows its exact value; every value is also in
 * the table view.
 */
export function Heatmap({
  rows,
  columns,
  values,
  max: maxProp,
  formatValue,
  lessLabel,
  moreLabel,
  "aria-label": ariaLabel,
  tableLabel,
  chartLabel,
  className,
}: HeatmapProps) {
  const texts = useText(TEXT);
  lessLabel ??= texts.lessLabel;
  moreLabel ??= texts.moreLabel;
  tableLabel ??= texts.tableLabel;
  chartLabel ??= texts.chartLabel;
  const locale = useLocale();
  const plotRef = useRef<HTMLDivElement>(null);
  const width = useWidth(plotRef);
  const [hover, setHover] = useState<{ r: number; c: number; x: number; y: number } | null>(null);
  const fmt = formatValue ?? ((v: number) => formatNumber(v, locale));

  const max = maxProp ?? Math.max(0, ...values.flat());
  const level = (v: number | undefined) =>
    v === undefined || v <= 0 || max <= 0 ? 0 : Math.min(5, Math.max(1, Math.ceil((v / max) * 5)));
  const labelCol = labelRoom(rows);
  const step = labelStep(columns.length, width - labelCol, 28);
  const grid = { gridTemplateColumns: `${labelCol}px repeat(${columns.length}, minmax(0, 1fr))` };

  const hovered = hover ? values[hover.r]?.[hover.c] : undefined;

  const plot = (
    // Columns are usually time, which runs left to right in every locale.
    <div dir="ltr" className="relative" onPointerLeave={() => setHover(null)}>
      <div className="grid gap-0.5" style={grid}>
        {rows.map((row, r) => (
          <div key={row + r} className="contents">
            <span className="max-w-full self-center justify-self-start truncate pe-2 text-[11px] [unicode-bidi:plaintext] text-muted">
              {row}
            </span>
            {columns.map((column, c) => {
              const v = values[r]?.[c];
              return (
                <span
                  key={column + c}
                  onPointerEnter={(event) => {
                    const cell = event.currentTarget;
                    setHover({
                      r,
                      c,
                      x: cell.offsetLeft + cell.offsetWidth / 2,
                      y: cell.offsetTop + cell.offsetHeight / 2,
                    });
                  }}
                  className={cn(
                    "aspect-square min-h-2 rounded-[3px]",
                    STEPS[level(v)],
                    hover?.r === r && hover.c === c && "outline-2 outline-offset-1 outline-(--text-primary)",
                  )}
                />
              );
            })}
          </div>
        ))}
        <span />
        {columns.map((column, c) => (
          <span key={column + c} className="overflow-visible pt-1 text-[11px] whitespace-nowrap text-muted">
            {c % step === 0 ? column : ""}
          </span>
        ))}
      </div>
      {hover && (
        <ChartTooltip
          x={hover.x}
          y={hover.y}
          width={width}
          title={`${rows[hover.r] ?? ""} · ${columns[hover.c] ?? ""}`}
          rows={[
            {
              label: "",
              value: hovered === undefined ? "–" : fmt(hovered),
              swatch: STEPS[level(hovered)] ?? "",
            },
          ]}
        />
      )}
    </div>
  );

  return (
    <ChartFrame
      plotRef={plotRef}
      label={ariaLabel}
      plot={plot}
      legend={
        <span aria-hidden className="flex items-center gap-1 text-caption text-muted">
          <span className="me-1">{lessLabel}</span>
          {STEPS.map((bg) => (
            <span key={bg} className={cn("size-3 rounded-[3px]", bg)} />
          ))}
          <span className="ms-1">{moreLabel}</span>
        </span>
      }
      table={{
        columns: ["", ...columns],
        rows: rows.map((row, r) => ({
          label: row,
          values: columns.map((_, c) => {
            const v = values[r]?.[c];
            return v === undefined ? "–" : fmt(v);
          }),
        })),
      }}
      tableLabel={tableLabel}
      chartLabel={chartLabel}
      className={className}
    />
  );
}
