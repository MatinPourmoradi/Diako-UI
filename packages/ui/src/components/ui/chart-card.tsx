import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatDate, formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { useSeen } from "../../lib/motion.ts";
import { ChartFrame, ChartTooltip, curve, labelStep, niceTicks, useSize, CHART_TEXT } from "./chart-kit.tsx";
import { EmptyState } from "./empty-state.tsx";
import { SegmentedControl } from "./segmented-control.tsx";
import { Skeleton } from "./skeleton.tsx";
import { StatCard, type StatCardProps } from "./stat-card.tsx";

const TEXT = {
  en: {
    ...CHART_TEXT.en,
    rangesLabel: "Period",
    scrubberLabel: "Selected span",
    start: "start",
    end: "end",
    legendLabel: "Series",
    emptyTitle: "No data for this period",
  },
  fa: {
    ...CHART_TEXT.fa,
    rangesLabel: "بازه",
    scrubberLabel: "بازهٔ انتخاب‌شده",
    start: "شروع",
    end: "پایان",
    legendLabel: "سری‌ها",
    emptyTitle: "داده‌ای برای این بازه نیست",
  },
};

export type ChartCardX = string | number | Date;

export interface ChartCardSeries {
  id: string;
  label: string;
  /** Shown in the legend; markers and icons let series differ by more than colour. */
  icon?: ReactNode;
  /** Points oldest first. Every series uses the same x values as the focused one. */
  data: { x: ChartCardX; y: number }[];
}

export interface ChartCardMarker {
  /** An x value from the data. */
  x: ChartCardX;
  icon: ReactNode;
  tone?: "ink" | "brand";
  /** What happened there; read in the tooltip-free table and as a title. */
  label?: string;
}

export interface ChartCardProps {
  /** KPI row at the top. */
  stats?: StatCardProps[];
  /** The big number beside the stats. Already formatted. */
  headline?: { value: string; caption: string };
  series: ChartCardSeries[];
  /** The one series drawn in chart-1; the others are muted. */
  focusedSeriesId: string;
  /** Pass to control the focus; without it the legend switches focus by itself. */
  onFocusedSeriesChange?: (id: string) => void;
  /** Line over bars (default), line only, or bars only. */
  variant?: "line-bars" | "line" | "bars";
  /** Period switch under the plot ("1W", "1M"…). */
  range?: string;
  ranges?: string[];
  onRangeChange?: (range: string) => void;
  rangesLabel?: string;
  markers?: ChartCardMarker[];
  /** Range scrubber under the plot: the bars in the chosen span light up. Default true. */
  scrubber?: boolean;
  /** Fires with the chosen [first, last] point indexes, or null for the whole period. */
  onSelectionChange?: (selection: [number, number] | null) => void;
  scrubberLabel?: string;
  /** Names of the two scrubber thumbs. Default: scrubberLabel with "(start)" and "(end)". */
  scrubberThumbLabels?: [string, string];
  /** Names the legend's group of focus buttons. Default "Series". */
  legendLabel?: string;
  loading?: boolean;
  /** Shown in the plot when the focused series has no points. */
  emptyTitle?: string;
  emptyDescription?: ReactNode;
  formatValue?: (value: number) => string;
  /** Axis and tooltip text for an x value. Dates default to a short month and day in the locale. */
  formatX?: (x: ChartCardX) => string;
  /** Least plot height in px; grows to fill a taller container. Default 220. */
  height?: number;
  /** One-line trend summary. */
  "aria-label": string;
  tableLabel?: string;
  chartLabel?: string;
  className?: string;
}

const AXIS = 36;
const TOP = 12;
const BOTTOM = 4;

const keyOf = (x: ChartCardX) => (x instanceof Date ? x.getTime() : x);

/** A bar with a 4px rounded data end, anchored to the baseline. */
function barPath(x: number, y: number, w: number, h: number): string {
  const r = Math.min(4, w / 2, h);
  return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
}

/**
 * The hero time-series block of a dashboard: KPI row, headline value, one focused violet line over muted
 * bars, comparison lines, markers, a tooltip that follows the pointer, a range scrubber and a period switch.
 * The plot, scrubber and axis run left to right in every locale; the header follows the page.
 */
export function ChartCard({
  stats,
  headline,
  series,
  focusedSeriesId,
  onFocusedSeriesChange,
  variant = "line-bars",
  range,
  ranges,
  onRangeChange,
  rangesLabel,
  markers = [],
  scrubber = true,
  onSelectionChange,
  scrubberLabel,
  scrubberThumbLabels,
  legendLabel,
  loading = false,
  emptyTitle,
  emptyDescription,
  formatValue,
  formatX,
  height: minHeight = 220,
  "aria-label": ariaLabel,
  tableLabel,
  chartLabel,
  className,
}: ChartCardProps) {
  const texts = useText(TEXT);
  rangesLabel ??= texts.rangesLabel;
  scrubberLabel ??= texts.scrubberLabel;
  legendLabel ??= texts.legendLabel;
  emptyTitle ??= texts.emptyTitle;
  tableLabel ??= texts.tableLabel;
  chartLabel ??= texts.chartLabel;
  scrubberThumbLabels ??= [`${scrubberLabel} (${texts.start})`, `${scrubberLabel} (${texts.end})`];
  const locale = useLocale();
  const plotRef = useRef<HTMLDivElement>(null);
  const [width, boxHeight] = useSize(plotRef, 640);
  const height = Math.max(minHeight, boxHeight);
  const seen = useSeen(plotRef);
  const [innerFocus, setInnerFocus] = useState(focusedSeriesId);
  const [hover, setHover] = useState<number | null>(null);
  const [chosen, setChosen] = useState<[number, number] | null>(null);

  const fmt = formatValue ?? ((v: number) => formatNumber(v, locale));
  const axisFmt = formatValue ?? ((v: number) => formatNumber(v, locale, { notation: "compact" }));
  const fmtX =
    formatX ??
    ((x: ChartCardX) =>
      x instanceof Date ? formatDate(x, locale, { month: "short", day: "numeric" }) : String(x));

  const focusId = onFocusedSeriesChange ? focusedSeriesId : innerFocus;
  const focused = series.find((s) => s.id === focusId) ?? series[0];
  const others = variant === "bars" ? [] : series.filter((s) => s !== focused);
  const points = focused?.data ?? [];
  const n = points.length;
  // Shorter data can leave the chosen span outside the plot; it then counts as the whole period.
  const selection = chosen && chosen[1] < n ? chosen : null;

  const values = [...points, ...others.flatMap((s) => s.data)].map((p) => p.y);
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const low = ticks[0] ?? 0;
  const high = ticks.at(-1) ?? 1;
  const plotW = Math.max(1, width - AXIS);
  const plotH = height - TOP - BOTTOM;
  const band = plotW / Math.max(n, 1);
  const x = (i: number) => AXIS + band * (i + 0.5);
  const y = (v: number) => TOP + (1 - (v - low) / (high - low || 1)) * plotH;
  const barW = Math.max(1, Math.min(24, band - 2));
  const inSpan = (i: number) => selection !== null && i >= selection[0] && i <= selection[1];

  const pick = (id: string) => {
    if (onFocusedSeriesChange) onFocusedSeriesChange(id);
    else setInnerFocus(id);
  };

  const onMove = (clientX: number) => {
    const rect = plotRef.current?.getBoundingClientRect();
    if (!rect || n === 0) return;
    setHover(Math.min(n - 1, Math.max(0, Math.floor((clientX - rect.left - AXIS) / band))));
  };

  const header = (stats?.length || headline) && (
    <div className="flex flex-wrap items-start justify-between gap-6">
      {stats && stats.length > 0 && (
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} loading={stat.loading ?? loading} />
          ))}
        </div>
      )}
      {headline && (
        <div className="grid justify-items-end gap-1 text-end">
          {loading ? (
            <Skeleton shape="title" width={160} height={48} />
          ) : (
            <span className="text-display-xl text-primary tabular-nums">{headline.value}</span>
          )}
          <span className="text-caption text-muted">{headline.caption}</span>
        </div>
      )}
    </div>
  );

  const legend = series.length > 1 && (
    <div
      role="group"
      aria-label={legendLabel}
      className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-muted"
    >
      {series.map((s) => {
        const on = s === focused;
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={on}
            onClick={() => pick(s.id)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 border-b-2 border-transparent pb-1 outline-none [&_svg]:size-4",
              "hover:text-primary focus-visible:rounded-check focus-visible:shadow-focus",
              on && "border-(--chart-1) text-primary",
            )}
          >
            {s.icon ?? (
              <span
                aria-hidden
                className={cn("h-0.5 w-3.5 rounded-full", on ? "bg-chart-1" : "bg-chart-line-muted")}
              />
            )}
            {s.label}
          </button>
        );
      })}
    </div>
  );

  const tip =
    hover !== null && points[hover]
      ? {
          title: fmtX(points[hover].x),
          rows: [focused, ...others].flatMap((s) => {
            const p = s?.data[hover];
            return s && p
              ? [
                  {
                    label: s.label,
                    value: fmt(p.y),
                    swatch: s === focused ? "bg-chart-1" : "bg-chart-line-muted",
                  },
                ]
              : [];
          }),
          x: x(hover),
          y: TOP + plotH / 2,
        }
      : null;

  const linePath = (data: { y: number }[]) =>
    curve(
      data.map((p, i) => [x(i), y(p.y)]),
      true,
    );

  const plot = (
    <>
      <svg
        width={width}
        height={height}
        className="[direction:ltr] [&_text]:[unicode-bidi:plaintext] block touch-pan-y overflow-visible"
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
        {variant !== "line" && (
          <g
            className="origin-(--_o) transition-transform duration-(--duration-slower) ease-standard motion-reduce:transition-none"
            style={{
              ["--_o" as string]: `0 ${y(Math.max(low, 0))}px`,
              transform: seen ? undefined : "scaleY(0)",
            }}
          >
            {points.map((p, i) => {
              const base = y(Math.max(low, 0));
              const top = y(Math.max(p.y, low));
              return (
                <path
                  key={i}
                  d={barPath(x(i) - barW / 2, Math.min(top, base), barW, Math.abs(base - top))}
                  className={
                    hover === i
                      ? "fill-chart-1"
                      : variant === "bars"
                        ? selection && !inSpan(i)
                          ? "fill-chart-bar-muted"
                          : "fill-chart-1"
                        : inSpan(i)
                          ? "fill-chart-1 opacity-(--opacity-chart-range)"
                          : "fill-chart-bar-muted"
                  }
                />
              );
            })}
          </g>
        )}
        {others.map((s) => (
          <path
            key={s.id}
            d={linePath(s.data.slice(0, n))}
            fill="none"
            strokeWidth={1}
            className="stroke-chart-line-muted"
          />
        ))}
        {variant !== "bars" && n > 0 && (
          <path
            d={linePath(points)}
            fill="none"
            pathLength={1}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={1}
            strokeDashoffset={seen ? 0 : 1}
            className="stroke-chart-1 transition-[stroke-dashoffset] duration-(--duration-slower) ease-standard motion-reduce:transition-none"
          />
        )}
        {markers.map((m, k) => {
          const i = points.findIndex((p) => keyOf(p.x) === keyOf(m.x));
          const p = points[i];
          return p ? (
            <circle
              key={k}
              cx={x(i)}
              cy={y(p.y)}
              r={5}
              strokeWidth={2}
              className={cn(m.tone === "brand" ? "fill-brand" : "fill-inverse", "stroke-surface")}
            />
          ) : null;
        })}
        {hover !== null && points[hover] && variant !== "bars" && (
          <circle
            cx={x(hover)}
            cy={y(points[hover].y)}
            r={5}
            strokeWidth={2}
            className="fill-chart-1 stroke-surface"
          />
        )}
      </svg>
      {markers.map((m, k) => {
        const i = points.findIndex((p) => keyOf(p.x) === keyOf(m.x));
        const p = points[i];
        return p ? (
          <span
            key={k}
            title={m.label}
            className={cn(
              "pointer-events-none absolute grid h-8 w-11 place-items-center rounded-full [&_svg]:size-4",
              m.tone === "brand"
                ? "bg-brand text-on-brand shadow-(--shadow-brand)"
                : "bg-inverse text-on-inverse",
            )}
            // Physical on purpose: the plot runs left to right in every locale.
            style={{ left: x(i), top: Math.max(16, y(p.y) - 28), transform: "translate(-50%, -50%)" }}
          >
            {m.icon}
          </span>
        ) : null;
      })}
      {tip && <ChartTooltip {...tip} width={width} />}
    </>
  );

  const step = labelStep(n, plotW, 72);
  const below = n > 0 && (
    <div dir="ltr" className="grid gap-2">
      {scrubber && n > 1 && (
        <DirectionProvider direction="ltr">
          <BaseSlider.Root
            value={selection ?? [0, n - 1]}
            min={0}
            max={n - 1}
            step={1}
            minStepsBetweenValues={1}
            onValueChange={(next) => {
              const [a = 0, b = n - 1] = next as number[];
              const span: [number, number] | null = a === 0 && b === n - 1 ? null : [a, b];
              setChosen(span);
              onSelectionChange?.(span);
            }}
            style={{ marginInlineStart: AXIS + band / 2, marginInlineEnd: band / 2 }}
          >
            <BaseSlider.Control className="flex h-7 w-full cursor-pointer touch-none items-center select-none">
              <BaseSlider.Track className="relative h-7 w-full rounded-full bg-chart-grid">
                <BaseSlider.Indicator className="rounded-full border-x-6 border-(--border-strong) bg-raised" />
                {[0, 1].map((index) => (
                  <BaseSlider.Thumb
                    key={index}
                    index={index}
                    getAriaLabel={() => scrubberThumbLabels[index] ?? scrubberLabel}
                    getAriaValueText={(_formatted, value) => {
                      const p = points[value];
                      return p ? fmtX(p.x) : String(value);
                    }}
                    className="h-7 w-3 cursor-ew-resize rounded-full outline-none has-focus-visible:shadow-focus"
                  />
                ))}
              </BaseSlider.Track>
            </BaseSlider.Control>
          </BaseSlider.Root>
        </DirectionProvider>
      )}
      <div aria-hidden className="relative h-4 text-caption whitespace-nowrap text-muted">
        {points.map((p, i) =>
          i % step === 0 ? (
            <span
              key={i}
              className="absolute top-0 -translate-x-1/2 [unicode-bidi:plaintext]"
              style={{ left: x(i) }}
            >
              {fmtX(p.x)}
            </span>
          ) : null,
        )}
      </div>
    </div>
  );

  const rangeSwitch = ranges && ranges.length > 0 && range !== undefined && onRangeChange && (
    <SegmentedControl
      plain
      aria-label={rangesLabel}
      options={ranges.map((r) => ({ value: r, label: r }))}
      value={range}
      onChange={(next) => {
        // The span was picked in the old period's points; the new period starts whole.
        if (chosen) {
          setChosen(null);
          onSelectionChange?.(null);
        }
        onRangeChange(next);
      }}
    />
  );

  const body = (
    <ChartFrame
      plotRef={plotRef}
      label={ariaLabel}
      plot={
        loading ? (
          <Skeleton shape="block" height={minHeight} />
        ) : n === 0 ? (
          <div className="grid h-full place-items-center">
            <EmptyState title={emptyTitle} description={emptyDescription} />
          </div>
        ) : (
          plot
        )
      }
      below={!loading && below}
      height={minHeight}
      legend={rangeSwitch || undefined}
      table={{
        columns: ["", ...[focused, ...others].flatMap((s) => (s ? [s.label] : []))],
        rows: points.map((p, i) => ({
          label: fmtX(p.x),
          values: [focused, ...others].flatMap((s) => {
            const v = s?.data[i];
            return s ? [v ? fmt(v.y) : "–"] : [];
          }),
        })),
      }}
      tableLabel={tableLabel}
      chartLabel={chartLabel}
    />
  );

  return (
    <section className={cn("grid min-w-0 gap-4", className)}>
      {header}
      {legend}
      {body}
    </section>
  );
}
