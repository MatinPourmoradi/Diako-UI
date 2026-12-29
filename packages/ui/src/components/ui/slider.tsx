import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: { start: "start", end: "end" },
  fa: { start: "شروع", end: "پایان" },
};

export interface SliderProps {
  /** One number, or a [start, end] pair for a range with two thumbs. */
  value: number | [number, number];
  onValueChange: (value: number | [number, number]) => void;
  /** Fires once when the pointer is released or a key step ends (save here, not on every move). */
  onValueCommitted?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  tone?: "brand" | "ink" | "success" | "warning" | "danger" | "info";
  /** Track and thumb: sm · md (default) · lg. */
  size?: "sm" | "md" | "lg";
  /** Labelled ticks under the track, e.g. [{ value: 0, label: "0%" }, …]. */
  marks?: { value: number; label: string }[];
  /** Icon or text before the track (e.g. a quiet speaker). */
  startContent?: ReactNode;
  /** Icon or text after the track (e.g. a loud speaker). */
  endContent?: ReactNode;
  /** Text for a value, used in the bubble, the label row and aria-valuetext ("62%", "70 min"). Digits follow the locale by default. */
  formatValue?: (v: number) => string;
  /** Visible label above the track; the current value is shown at inline-end of the same row. */
  label?: ReactNode;
  /** Shows min and max under the track. */
  showScale?: boolean;
  disabled?: boolean;
  name?: string;
  /** Accessible name of the slider; for a range, " (start)" / " (end)", in the panel's language, is added per thumb unless thumbLabels is given. */
  "aria-label": string;
  /** Names of the two range thumbs, e.g. ["Minimum", "Maximum"]. */
  thumbLabels?: [string, string];
  className?: string;
}

const FILL = {
  brand: "bg-progress-fill",
  ink: "bg-selected",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
} as const;

const SIZE = {
  sm: { track: "h-1", thumb: "size-3.5", control: "h-4" },
  md: { track: "h-(--progress-height)", thumb: "size-5", control: "h-5" },
  lg: { track: "h-3", thumb: "size-7", control: "h-7" },
} as const;

/**
 * A draggable thumb on a track for an approximate value or a range (Base UI Slider). Arrow keys step and
 * follow the reading direction, Page keys jump; the value shows in a bubble while dragging or focused.
 * Positions are logical, so in RTL the minimum sits on the right and the fill grows leftward.
 */
export function Slider({
  value,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  tone = "brand",
  size = "md",
  marks,
  startContent,
  endContent,
  formatValue,
  label,
  showScale = false,
  disabled = false,
  name,
  "aria-label": ariaLabel,
  thumbLabels,
  className,
}: SliderProps) {
  const texts = useText(TEXT);
  const locale = useLocale();
  const labelId = useId();
  const format = formatValue ?? ((v: number) => formatNumber(v, locale));
  const values = Array.isArray(value) ? value : [value];
  const range = values.length === 2;
  const thumbLabel = (index: number) =>
    range ? (thumbLabels?.[index] ?? `${ariaLabel} (${index === 0 ? texts.start : texts.end})`) : ariaLabel;

  return (
    <BaseSlider.Root
      value={value}
      onValueChange={(next) => onValueChange(next as number | [number, number])}
      onValueCommitted={onValueCommitted && ((next) => onValueCommitted(next as number | [number, number]))}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      name={name}
      aria-labelledby={label ? labelId : undefined}
      className={cn(
        "group/slider grid min-w-0 gap-3 data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled)",
        className,
      )}
    >
      {label && (
        <div className="flex items-baseline justify-between gap-3 text-body-sm text-secondary">
          <span id={labelId}>{label}</span>
          <span className="font-medium text-primary tabular-nums">{values.map(format).join(" – ")}</span>
        </div>
      )}
      {/* Marks hang below the track, out of flow: the margin keeps what follows clear of them. */}
      <div className={cn("flex items-center gap-3", marks?.length && "mb-6")}>
        {startContent && (
          <span
            aria-hidden
            className="inline-flex shrink-0 text-muted [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]"
          >
            {startContent}
          </span>
        )}
        <BaseSlider.Control
          className={cn("flex w-full cursor-pointer touch-none items-center select-none", SIZE[size].control)}
        >
          <BaseSlider.Track
            className={cn("relative w-full rounded-full bg-progress-track", SIZE[size].track)}
          >
            <BaseSlider.Indicator className={cn("rounded-full", FILL[tone])} />
            {values.map((v, index) => (
              <BaseSlider.Thumb
                key={index}
                index={index}
                getAriaLabel={() => thumbLabel(index)}
                getAriaValueText={(_formatted, current) => format(current)}
                className={cn(
                  "group/thumb cursor-grab rounded-full",
                  SIZE[size].thumb,
                  "bg-slider-thumb shadow-thumb outline-none",
                  "transition-[scale] duration-(--duration-fast) ease-spring hover:scale-(--scale-hover)",
                  "has-focus-visible:shadow-focus data-dragging:cursor-grabbing",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute bottom-7 start-1/2 translate-x-[calc(-50%*var(--hl-dir))] rounded-tooltip bg-tooltip px-2 py-1",
                    "text-label-sm whitespace-nowrap text-on-tooltip tabular-nums opacity-0",
                    "transition-opacity duration-(--duration-fast)",
                    "group-data-dragging/thumb:opacity-100 group-has-focus-visible/thumb:opacity-100",
                  )}
                >
                  {format(v)}
                </span>
              </BaseSlider.Thumb>
            ))}
            {marks?.map((mark) => (
              <span
                key={mark.value}
                aria-hidden
                className="absolute top-[calc(100%+0.75rem)] start-(--mark) translate-x-[calc(-50%*var(--hl-dir))] text-caption whitespace-nowrap text-muted tabular-nums"
                style={{ "--mark": `${((mark.value - min) / (max - min)) * 100}%` } as CSSProperties}
              >
                {mark.label}
              </span>
            ))}
          </BaseSlider.Track>
        </BaseSlider.Control>
        {endContent && (
          <span
            aria-hidden
            className="inline-flex shrink-0 text-muted [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]"
          >
            {endContent}
          </span>
        )}
      </div>

      {showScale && (
        <div aria-hidden className="flex justify-between text-caption text-muted tabular-nums">
          <span>{format(min)}</span>
          <span>{format(max)}</span>
        </div>
      )}
    </BaseSlider.Root>
  );
}
