import { useRef, useState, type CSSProperties } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { useSeen } from "../../lib/motion.ts";
import {
  ChartFrame,
  ChartLegend,
  ChartTooltip,
  labelStep,
  MAX_SERIES,
  niceTicks,
  SERIES,
  useSize,
  CHART_TEXT,
} from "./chart-kit.tsx";

export interface BarChartSeries {
  id: string;
  label: string;
  /** One value per category; 0 or more (bars start at zero). */
  data: number[];
}

export interface BarChartProps {
  categories: string[];
  /** Up to five. One series: bars are muted with the active one in violet. */
  series: BarChartSeries[];
  layout?: "grouped" | "stacked";
  /** horizontal suits long category names. */
  orientation?: "vertical" | "horizontal";
  /** The highlighted category when nothing is hovered. Default: the last for one series, none for several. */
  focusedIndex?: number;
  formatValue?: (value: number) => string;
  /** Least plot height in px (vertical; horizontal also fits 36px per row); grows to fill a taller card. Default 240. */
  height?: number;
  /** One-line summary of what the chart shows. */
  "aria-label": string;
  tableLabel?: string;
  chartLabel?: string;
  className?: string;
}

const AXIS = 32; // value-axis label room
const BASE = 22; // category-label room
const GAP = 2; // surface gap between adjacent bars and stacked segments
const RADIUS = 4;

/** A bar with its data end rounded (4px) and the baseline end square. */
function barPath(x: number, y: number, w: number, h: number, end: "top" | "right") {
  if (w <= 0 || h <= 0) return "";
  if (end === "top") {
    const r = Math.min(RADIUS, w / 2, h);
    return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
  }
  const r = Math.min(RADIUS, h / 2, w);
  return `M${x} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x}Z`;
}

/**
 * Bars for comparing categories or periods, from zero. Grouped or stacked, vertical or horizontal, up to five
 * series. Hovering a category colours it and mutes the rest, with a tooltip. All bars grow from the baseline
 * together the first time the chart is seen. "View as table" shows the same data.
 */
export function BarChart({
  categories,
  series: allSeries,
  layout = "grouped",
  orientation = "vertical",
  focusedIndex,
  formatValue,
  height: heightProp = 240,
  "aria-label": ariaLabel,
  tableLabel,
  chartLabel,
  className,
}: BarChartProps) {
  const texts = useText(CHART_TEXT);
  tableLabel ??= texts.tableLabel;
  chartLabel ??= texts.chartLabel;
  const locale = useLocale();
  const series = allSeries.slice(0, MAX_SERIES);
  const plotRef = useRef<HTMLDivElement>(null);
  const [width, boxHeight] = useSize(plotRef);
  const seen = useSeen(plotRef);
  const [hover, setHover] = useState<number | null>(null);
  const fmt = formatValue ?? ((v: number) => formatNumber(v, locale));
  const axisFmt = formatValue ?? ((v: number) => formatNumber(v, locale, { notation: "compact" }));

  const stacked = layout === "stacked" && series.length > 1;
  const totals = categories.map((_, i) => series.reduce((sum, s) => sum + Math.max(0, s.data[i] ?? 0), 0));
  const peak = stacked ? Math.max(0, ...totals) : Math.max(0, ...series.flatMap((s) => s.data));
  const ticks = niceTicks(0, peak);
  const top = ticks.at(-1) ?? 1;
  const single = series.length === 1;
  const active = hover ?? focusedIndex ?? (single ? categories.length - 1 : null);
  const horizontal = orientation === "horizontal";
  // Horizontal bars get at least 36px per row.
  const minHeight = horizontal ? Math.max(heightProp, categories.length * 36 + BASE) : heightProp;
  const height = Math.max(minHeight, boxHeight);

  // Geometry: the value axis runs along y (vertical) or x (horizontal).
  const labelRoom = horizontal ? Math.min(140, width * 0.3) : AXIS;
  const plotW = width - labelRoom - (horizontal ? 8 : 0);
  const plotH = height - BASE;
  const span = horizontal ? plotH : plotW;
  const band = span / Math.max(1, categories.length);
  const groupW = Math.min(
    band * 0.7,
    stacked || single ? 40 : 28 * series.length + GAP * (series.length - 1),
  );
  const barW = stacked || single ? groupW : (groupW - GAP * (series.length - 1)) / series.length;
  const scale = (v: number) => (v / top) * (horizontal ? plotW : plotH);
  const step = labelStep(categories.length, horizontal ? Infinity : plotW);

  const bars = categories.flatMap((_, i) => {
    const start = (horizontal ? 0 : labelRoom) + i * band + (band - groupW) / 2;
    let offset = 0;
    return series.map((s, k) => {
      const value = Math.max(0, s.data[i] ?? 0);
      const length = scale(value);
      const lead = stacked ? offset : 0;
      // Stacked segments give up 2px to the surface gap; the top one keeps its rounded end.
      const isTop = !stacked || series.slice(k + 1).every((n) => !(n.data[i] ?? 0));
      const gap = stacked && offset > 0 ? GAP : 0;
      if (stacked) offset += length;
      const along = barW;
      const cross = stacked ? start : start + k * (barW + GAP);
      const muted = active !== null && active !== i;
      const color = single
        ? active === i
          ? SERIES[0].fill
          : "fill-chart-bar-muted"
        : muted
          ? "fill-chart-bar-muted"
          : SERIES[k]?.fill;
      const d = horizontal
        ? isTop
          ? barPath(labelRoom + 8 + lead + gap, cross, length - gap, along, "right")
          : `M${labelRoom + 8 + lead + gap} ${cross}h${Math.max(0, length - gap)}v${along}h${-Math.max(0, length - gap)}Z`
        : isTop
          ? barPath(cross, plotH - lead - length, along, length - gap, "top")
          : `M${cross} ${plotH - lead - length}h${along}v${Math.max(0, length - gap)}h${-along}Z`;
      return (
        <path
          key={`${i}-${s.id}`}
          d={d}
          className={cn(color, "transition-[fill] duration-(--duration-fast)")}
        />
      );
    });
  });

  const tip =
    hover !== null && categories[hover] !== undefined
      ? {
          title: categories[hover],
          rows: series.map((s, k) => ({
            label: s.label,
            value: fmt(s.data[hover] ?? 0),
            swatch: SERIES[k]?.bg ?? "",
          })),
          x: horizontal
            ? labelRoom +
              8 +
              scale(stacked ? (totals[hover] ?? 0) : Math.max(...series.map((s) => s.data[hover] ?? 0)))
            : labelRoom + hover * band + band / 2,
          y: horizontal ? hover * band + band / 2 : plotH / 2,
        }
      : null;

  const plot = (
    <>
      <svg
        width={width}
        height={height}
        className="[direction:ltr] [&_text]:[unicode-bidi:plaintext] block overflow-visible"
        onPointerLeave={() => setHover(null)}
      >
        {/* Grid and value labels: recessive. */}
        {ticks.map((t) => {
          const p = scale(t);
          return horizontal ? (
            <g key={t}>
              <line
                x1={labelRoom + 8 + p}
                x2={labelRoom + 8 + p}
                y1={0}
                y2={plotH}
                className="stroke-chart-grid"
              />
              <text
                x={labelRoom + 8 + p}
                y={height - 6}
                textAnchor="middle"
                className="fill-(--text-muted) text-[11px]"
              >
                {axisFmt(t)}
              </text>
            </g>
          ) : (
            <g key={t}>
              <line x1={labelRoom} x2={width} y1={plotH - p} y2={plotH - p} className="stroke-chart-grid" />
              <text x={0} y={plotH - p + 4} className="fill-(--text-muted) text-[11px]">
                {axisFmt(t)}
              </text>
            </g>
          );
        })}
        <g
          style={{ "--_o": horizontal ? `${labelRoom + 8}px 0` : `0 ${plotH}px` } as CSSProperties}
          className={cn(
            "origin-(--_o) transition-transform duration-(--duration-slower) ease-expo motion-reduce:transition-none",
            !seen && (horizontal ? "scale-x-0" : "scale-y-0"),
          )}
        >
          {bars}
        </g>
        {categories.map((category, i) =>
          i % step === 0 || horizontal ? (
            <text
              key={i}
              x={horizontal ? labelRoom : labelRoom + i * band + band / 2}
              y={horizontal ? i * band + band / 2 + 4 : height - 4}
              textAnchor={horizontal ? "end" : "middle"}
              className="fill-(--text-muted) text-[11px]"
            >
              {category}
            </text>
          ) : null,
        )}
        {/* Hit areas: a whole category band, bigger than the bars. */}
        {categories.map((_, i) => (
          <rect
            key={i}
            x={horizontal ? 0 : labelRoom + i * band}
            y={horizontal ? i * band : 0}
            width={horizontal ? width : band}
            height={horizontal ? band : plotH}
            fill="transparent"
            onPointerEnter={() => setHover(i)}
          />
        ))}
      </svg>
      {tip && <ChartTooltip {...tip} width={width} />}
    </>
  );

  return (
    <ChartFrame
      plotRef={plotRef}
      label={ariaLabel}
      plot={plot}
      height={minHeight}
      legend={
        series.length > 1 ? (
          <ChartLegend
            items={series.map((s, k) => ({ id: s.id, label: s.label, swatch: SERIES[k]?.bg ?? "" }))}
          />
        ) : undefined
      }
      table={{
        columns: ["", ...series.map((s) => s.label)],
        rows: categories.map((category, i) => ({
          label: category,
          values: series.map((s) => fmt(s.data[i] ?? 0)),
        })),
      }}
      tableLabel={tableLabel}
      chartLabel={chartLabel}
      className={className}
    />
  );
}
