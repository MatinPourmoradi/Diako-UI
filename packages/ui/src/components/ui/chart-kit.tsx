import { useEffect, useId, useState, type ReactNode, type RefObject } from "react";
import { cn } from "../../lib/cn.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "./table.tsx";

export const CHART_TEXT = {
  en: { tableLabel: "View as table", chartLabel: "View as chart" },
  fa: { tableLabel: "نمایش به‌صورت جدول", chartLabel: "نمایش به‌صورت نمودار" },
};

/**
 * Shared parts of BarChart and LineChart: series colours, nice ticks, width tracking, tooltip, legend and the
 * table alternative. Internal: not exported from the package index.
 */

/**
 * Series order: violet, ink, amber, blue, green. Amber and green sit apart because they collapse for
 * deuteranopes when adjacent (checked with the dataviz palette validator in both themes).
 */
export const SERIES = [
  { stroke: "stroke-chart-1", fill: "fill-chart-1", bg: "bg-chart-1" },
  { stroke: "stroke-chart-2", fill: "fill-chart-2", bg: "bg-chart-2" },
  { stroke: "stroke-chart-4", fill: "fill-chart-4", bg: "bg-chart-4" },
  { stroke: "stroke-chart-3", fill: "fill-chart-3", bg: "bg-chart-3" },
  { stroke: "stroke-chart-5", fill: "fill-chart-5", bg: "bg-chart-5" },
] as const;

export const MAX_SERIES = SERIES.length;

/** "Nice" axis ticks from 0 (or a negative minimum) to at least max: steps of 1, 2, 2.5 or 5 × 10ⁿ. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const low = Math.min(0, min);
  const high = max <= low ? low + 1 : max;
  const raw = (high - low) / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * power >= raw) ?? 10) * power;
  const start = Math.floor(low / step) * step;
  const ticks: number[] = [];
  for (let t = start; t < high + step - 1e-9; t += step) ticks.push(Number(t.toFixed(10)));
  return ticks;
}

/** Monotone cubic (Fritsch–Carlson) through the points: smooth, and never above or below the data. */
export function curve(points: [number, number][], smooth: boolean): string {
  if (points.length === 0) return "";
  const [first] = points;
  if (!first) return "";
  // A lone point (between two gaps) has no line to belong to: draw a small dot.
  if (points.length === 1) return `M${first[0] - 1} ${first[1]}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`;
  if (!smooth || points.length < 3) return points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
  const n = points.length;
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i] ?? [0, 0];
    const [x1, y1] = points[i + 1] ?? [0, 0];
    dx.push(x1 - x0);
    slope.push((y1 - y0) / (x1 - x0 || 1));
  }
  const tangent: number[] = [slope[0] ?? 0];
  for (let i = 1; i < n - 1; i++) {
    const a = slope[i - 1] ?? 0;
    const b = slope[i] ?? 0;
    const h0 = dx[i - 1] ?? 1;
    const h1 = dx[i] ?? 1;
    // Flat or turning: a level tangent keeps the curve from overshooting the data.
    tangent.push(a * b <= 0 ? 0 : (3 * (h0 + h1)) / ((2 * h1 + h0) / a + (h1 + 2 * h0) / b));
  }
  tangent.push(slope[n - 2] ?? 0);
  let d = `M${first[0]} ${first[1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i] ?? [0, 0];
    const [x1, y1] = points[i + 1] ?? [0, 0];
    const h = (dx[i] ?? 0) / 3;
    d += `C${x0 + h} ${y0 + h * (tangent[i] ?? 0)} ${x1 - h} ${y1 - h * (tangent[i + 1] ?? 0)} ${x1} ${y1}`;
  }
  return d;
}

/** The element's content width, kept up to date. */
export function useWidth(ref: RefObject<HTMLElement | null>, fallback = 480): number {
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(120, Math.round(entry.contentRect.width)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

/**
 * Width and height of the plot box. The box is at least the chart's `height` and grows with the space its
 * parent gives it (a stretched Card), so a chart fills its card instead of leaving a gap under it.
 */
export function useSize(ref: RefObject<HTMLElement | null>, fallbackWidth = 480): [number, number] {
  const [size, setSize] = useState<[number, number]>([fallbackWidth, 0]);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const next: [number, number] = [
        Math.max(120, Math.round(entry.contentRect.width)),
        Math.round(entry.contentRect.height),
      ];
      setSize((prev) => (prev[0] === next[0] && prev[1] === next[1] ? prev : next));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}

/** Show every k-th label so they don't collide (about 56px per label). */
export function labelStep(count: number, span: number, perLabel = 56): number {
  return Math.max(1, Math.ceil((count * perLabel) / Math.max(span, 1)));
}

export interface TooltipRow {
  label: string;
  value: string;
  swatch: string;
  dashed?: boolean;
}

/** A small card over the plot: the category on top, then one row per series. Values wear text colours. */
export function ChartTooltip({
  x,
  y,
  title,
  rows,
  width,
}: {
  x: number;
  y: number;
  title: string;
  rows: TooltipRow[];
  width: number;
}) {
  // Flip to the other side of the pointer near the right edge.
  const flip = x > width - 180;
  const locale = useLocale();
  return (
    <div
      aria-hidden
      // Its text reads in the panel's direction, also inside a plot that always runs left to right.
      dir={locale === "fa" ? "rtl" : "ltr"}
      className="pointer-events-none absolute z-10 grid min-w-36 gap-1.5 rounded-popover border border-menu-line bg-menu px-3 py-2.5 text-caption shadow-popover"
      style={{ left: x, top: y, transform: `translate(${flip ? "calc(-100% - 12px)" : "12px"}, -50%)` }}
    >
      <span className="font-medium text-primary">{title}</span>
      {rows.map((row, index) => (
        <span key={index} className="flex items-center gap-2 text-secondary">
          <span className={cn("h-0.5 w-3 shrink-0 rounded-full", row.swatch, row.dashed && "opacity-60")} />
          <span className="min-w-0 flex-1 truncate">{row.label}</span>
          <span className="font-medium text-primary tabular-nums">{row.value}</span>
        </span>
      ))}
    </div>
  );
}

export interface LegendItem {
  id: string;
  label: string;
  swatch: string;
  dashed?: boolean;
  hidden?: boolean;
}

/** One row of swatch + label under the plot. With onToggle each item is a toggle button (aria-pressed). */
export function ChartLegend({ items, onToggle }: { items: LegendItem[]; onToggle?: (id: string) => void }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-caption text-secondary">
      {items.map((item) => {
        const swatch = (
          <span
            aria-hidden
            className={cn(
              "inline-block h-0.5 w-3.5 shrink-0 rounded-full",
              item.dashed
                ? "border-t-2 border-dashed border-(--chart-line-muted) bg-transparent"
                : item.swatch,
              !item.dashed && "h-2.5 w-2.5 rounded-[3px]",
            )}
          />
        );
        return (
          <li key={item.id}>
            {onToggle ? (
              <button
                type="button"
                aria-pressed={!item.hidden}
                onClick={() => onToggle(item.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-check outline-none hover:text-primary focus-visible:shadow-focus",
                  item.hidden && "opacity-50 [&>span:last-child]:line-through",
                )}
              >
                {swatch}
                <span>{item.label}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                {swatch}
                <span>{item.label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The chart's frame: plot, legend, and a "View as table" toggle with the same data. */
export function ChartFrame({
  plotRef,
  label,
  plot,
  legend,
  below,
  table,
  tableLabel,
  chartLabel,
  height,
  className,
}: {
  plotRef: RefObject<HTMLDivElement | null>;
  label: string;
  plot: ReactNode;
  legend?: ReactNode;
  /** Under the plot, hidden with it in table view (a scrubber, an axis). */
  below?: ReactNode;
  table: { columns: string[]; rows: { label: string; values: string[] }[] };
  tableLabel: string;
  chartLabel: string;
  /** Least plot height in px; the plot grows into spare height. Leave out when the plot sizes itself. */
  height?: number;
  className?: string;
}) {
  const [asTable, setAsTable] = useState(false);
  const tableId = useId();
  return (
    // A flex column that grows: in a stretched Card the plot takes the spare height.
    <figure className={cn("m-0 flex min-h-0 min-w-0 flex-1 flex-col gap-3", className)}>
      {/* The plot stays mounted (hidden) so its width tracking survives the switch. */}
      <div
        ref={plotRef}
        role="img"
        aria-label={label}
        hidden={asTable}
        className={cn("relative min-w-0", height !== undefined && "flex-1")}
        style={{ minHeight: height }}
      >
        {/* Out of flow, so the drawing never props the box open: the box can shrink again. */}
        {height !== undefined ? <div className="absolute inset-0">{plot}</div> : plot}
      </div>
      {below && !asTable && below}
      {asTable && (
        <div id={tableId}>
          <Table aria-label={label} density="compact" maxHeight={`${(height ?? 280) + 40}px`}>
            <TableHead>
              <TableRow>
                {table.columns.map((column, index) => (
                  <TableHeaderCell key={index} align={index === 0 ? "start" : "end"}>
                    {column}
                  </TableHeaderCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {table.rows.map((row, at) => (
                <TableRow key={at}>
                  <TableCell>{row.label}</TableCell>
                  {row.values.map((value, index) => (
                    <TableCell key={index} align="end">
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {legend ?? <span />}
        <button
          type="button"
          aria-expanded={asTable}
          aria-controls={asTable ? tableId : undefined}
          onClick={() => setAsTable((v) => !v)}
          className="cursor-pointer rounded-check text-caption text-secondary outline-none hover:text-primary hover:underline focus-visible:shadow-focus"
        >
          {asTable ? chartLabel : tableLabel}
        </button>
      </div>
    </figure>
  );
}
