import { useRef, useState } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale } from "../../lib/halo-provider.tsx";
import { useSeen } from "../../lib/motion.ts";
import {
  ChartFrame,
  ChartLegend,
  ChartTooltip,
  labelStep,
  MAX_SERIES,
  niceTicks,
  SERIES,
  useWidth,
} from "./chart-kit.tsx";

export interface LineChartSeries {
  id: string;
  label: string;
  /** One value per label; null leaves a gap. */
  data: (number | null)[];
  /** The previous period: a thin dashed muted line (dashed, not only lighter). */
  dashed?: boolean;
}

export interface LineChartProps {
  /** Time points along x, oldest first ("Jan", "Feb"…). */
  labels: string[];
  /** Up to five. */
  series: LineChartSeries[];
  /** Monotone curves that never overshoot the data. Turn off for data with real spikes. Default true. */
  smooth?: boolean;
  formatValue?: (value: number) => string;
  /** Plot height in px. Default 240. */
  height?: number;
  /** One-line trend summary. */
  "aria-label": string;
  tableLabel?: string;
  chartLabel?: string;
  className?: string;
}

const AXIS = 36;
const BASE = 22;
const TOP = 8;

/** Monotone cubic (Fritsch–Carlson) through the points: smooth, and never above or below the data. */
function curve(points: [number, number][], smooth: boolean): string {
  if (points.length === 0) return "";
  const [first] = points;
  if (!first) return "";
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

/**
 * Lines over time for up to five series, with an optional dashed previous period. Hovering shows a guide,
 * a dot on each series and a tooltip; legend items toggle series. Lines draw in the first time the chart is
 * seen. Time runs left to right in every locale. No area fills.
 */
export function LineChart({
  labels,
  series: allSeries,
  smooth = true,
  formatValue,
  height = 240,
  "aria-label": ariaLabel,
  tableLabel = "View as table",
  chartLabel = "View as chart",
  className,
}: LineChartProps) {
  const locale = useLocale();
  const series = allSeries.slice(0, MAX_SERIES);
  const plotRef = useRef<HTMLDivElement>(null);
  const width = useWidth(plotRef);
  const seen = useSeen(plotRef);
  const [hidden, setHidden] = useState<string[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const fmt = formatValue ?? ((v: number) => formatNumber(v, locale));
  const axisFmt = formatValue ?? ((v: number) => formatNumber(v, locale, { notation: "compact" }));

  const shown = series.filter((s) => !hidden.includes(s.id));
  const values = shown.flatMap((s) => s.data.filter((v): v is number => v !== null));
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const low = ticks[0] ?? 0;
  const high = ticks.at(-1) ?? 1;
  const plotW = width - AXIS;
  const plotH = height - BASE - TOP;
  const x = (i: number) => AXIS + (labels.length > 1 ? (i / (labels.length - 1)) * plotW : plotW / 2);
  const y = (v: number) => TOP + (1 - (v - low) / (high - low || 1)) * plotH;
  const step = labelStep(labels.length, plotW);

  /** Each series' paths, split at gaps. */
  const pathsOf = (s: LineChartSeries) => {
    const runs: [number, number][][] = [[]];
    s.data.forEach((v, i) => {
      if (v === null) runs.push([]);
      else runs.at(-1)?.push([x(i), y(v)]);
    });
    return runs.filter((run) => run.length > 0).map((run) => curve(run, smooth));
  };

  const colourOf = (s: LineChartSeries) => {
    const k = series.indexOf(s);
    return s.dashed
      ? { stroke: "stroke-chart-line-muted", bg: "bg-chart-line-muted", fill: "fill-chart-line-muted" }
      : (SERIES[k] ?? SERIES[0]);
  };

  const onMove = (clientX: number) => {
    const rect = plotRef.current?.getBoundingClientRect();
    if (!rect || labels.length === 0) return;
    const ratio = (clientX - rect.left - AXIS) / (plotW || 1);
    setHover(Math.min(labels.length - 1, Math.max(0, Math.round(ratio * (labels.length - 1)))));
  };

  const tip =
    hover !== null && labels[hover] !== undefined
      ? {
          title: labels[hover],
          rows: shown
            .filter((s) => s.data[hover] != null)
            .map((s) => ({
              label: s.label,
              value: fmt(s.data[hover] ?? 0),
              swatch: colourOf(s).bg,
              dashed: s.dashed,
            })),
          x: x(hover),
          y: TOP + plotH / 2,
        }
      : null;

  const plot = (
    <>
      <svg
        width={width}
        height={height}
        className="block touch-pan-y overflow-visible"
        onPointerMove={(event) => onMove(event.clientX)}
        onPointerDown={(event) => onMove(event.clientX)}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={AXIS} x2={width} y1={y(t)} y2={y(t)} className="stroke-chart-grid" />
            <text x={0} y={y(t) + 4} className="fill-(--text-muted) text-[11px]">
              {axisFmt(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) =>
          i % step === 0 ? (
            <text
              key={label + i}
              x={x(i)}
              y={height - 4}
              textAnchor="middle"
              className="fill-(--text-muted) text-[11px]"
            >
              {label}
            </text>
          ) : null,
        )}
        {hover !== null && (
          <line x1={x(hover)} x2={x(hover)} y1={TOP} y2={TOP + plotH} className="stroke-(--border-strong)" />
        )}
        {/* Dashed comparison lines first, so the current period draws over them. */}
        {[...shown]
          .sort((a, b) => Number(Boolean(b.dashed)) - Number(Boolean(a.dashed)))
          .map((s) =>
            pathsOf(s).map((d, r) => (
              <path
                key={`${s.id}-${r}`}
                d={d}
                fill="none"
                // Solid lines draw in through a unit dash; a "4 4" dash keeps real units.
                pathLength={s.dashed ? undefined : 1}
                strokeWidth={s.dashed ? 1.5 : 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={s.dashed ? "4 4" : 1}
                strokeDashoffset={s.dashed || seen ? 0 : 1}
                className={cn(
                  colourOf(s).stroke,
                  !s.dashed &&
                    "transition-[stroke-dashoffset] duration-(--duration-slower) ease-standard motion-reduce:transition-none",
                  s.dashed && "transition-opacity duration-(--duration-slower)",
                  s.dashed && !seen && "opacity-0",
                )}
              />
            )),
          )}
        {hover !== null &&
          shown.map((s) => {
            const v = s.data[hover];
            return v == null ? null : (
              <circle
                key={s.id}
                cx={x(hover)}
                cy={y(v)}
                r={4}
                strokeWidth={2}
                className={cn(colourOf(s).fill, "stroke-surface")}
              />
            );
          })}
      </svg>
      {tip && <ChartTooltip {...tip} width={width} />}
    </>
  );

  return (
    <ChartFrame
      plotRef={plotRef}
      label={ariaLabel}
      plot={plot}
      height={height}
      legend={
        series.length > 1 ? (
          <ChartLegend
            items={series.map((s) => ({
              id: s.id,
              label: s.label,
              swatch: colourOf(s).bg,
              dashed: s.dashed,
              hidden: hidden.includes(s.id),
            }))}
            onToggle={(id) =>
              setHidden((all) =>
                all.includes(id)
                  ? all.filter((h) => h !== id)
                  : all.length < series.length - 1
                    ? [...all, id]
                    : all,
              )
            }
          />
        ) : undefined
      }
      table={{
        columns: ["", ...series.map((s) => s.label)],
        rows: labels.map((label, i) => ({
          label,
          values: series.map((s) => {
            const v = s.data[i];
            return v == null ? "–" : fmt(v);
          }),
        })),
      }}
      tableLabel={tableLabel}
      chartLabel={chartLabel}
      className={className}
    />
  );
}
