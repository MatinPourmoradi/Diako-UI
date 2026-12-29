import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  addMonths,
  dayToIso,
  formatDay,
  isoToDay,
  monthLength,
  monthStart,
  today as todayDay,
  toParts,
  weekStart,
  weekday,
  type CalendarSystem,
} from "../../lib/calendar.ts";
import { cn } from "../../lib/cn.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    previousLabel: "Previous month",
    nextLabel: "Next month",
    previousYearLabel: "Previous year",
    nextYearLabel: "Next year",
    startLabel: "start date",
    endLabel: "end date",
  },
  fa: {
    previousLabel: "ماه قبل",
    nextLabel: "ماه بعد",
    previousYearLabel: "سال قبل",
    nextYearLabel: "سال بعد",
    startLabel: "تاریخ شروع",
    endLabel: "تاریخ پایان",
  },
};

export type DateRange = { from: string; to?: string };

export interface CalendarProps {
  /** ISO date (single) or { from, to } (range; to is missing while the second click is pending). */
  value?: string | DateRange;
  onValueChange: (value: string | DateRange) => void;
  mode?: "single" | "range";
  /** "persian" renders Jalali, Saturday-first. Defaults from locale. */
  calendar?: CalendarSystem;
  /** ISO bounds; days outside are disabled (struck through). */
  min?: string;
  max?: string;
  disabledDates?: (iso: string) => boolean;
  /** Any ISO day in the visible month (controlled). */
  month?: string;
  onMonthChange?: (iso: string) => void;
  /** Months side by side (2 for ranges on wide screens). */
  months?: 1 | 2;
  /** Content under the grid, e.g. Today / Apply buttons. */
  footer?: ReactNode;
  /** Moves focus to the selected day (or today) on mount. */
  autoFocus?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  /** The same two buttons while the month list is open. Defaults "Previous year" / "Next year". */
  previousYearLabel?: string;
  nextYearLabel?: string;
  /** Spoken after the date on range ends. Defaults "start date" / "end date". */
  startLabel?: string;
  endLabel?: string;
  className?: string;
}

const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("size-(--icon-sm) rtl:-scale-x-100", flip && "-scale-x-100 rtl:scale-x-100")}
  >
    <path d="m15 6-6 6 6 6" />
  </svg>
);

const navButton = cn(
  "inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-secondary outline-none",
  "transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus",
  "disabled:pointer-events-none disabled:opacity-(--opacity-disabled)",
);

/**
 * Zero-height, seven days wide but never wider than its box: a popover sizes the calendar to it, while a
 * card can stretch the days wider or squeeze them narrower.
 */
const NaturalWidth = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("h-0 w-[calc(var(--calendar-day)*7)] max-w-full", className)} />
);

const dayButton = cn(
  "relative grid aspect-square max-h-(--calendar-day) w-full min-w-0 cursor-pointer place-items-center rounded-full text-body-sm text-primary tabular-nums outline-none",
  "transition-[background-color,color] duration-(--duration-fast) hover:bg-hover focus-visible:z-1 focus-visible:shadow-focus",
  "data-outside:text-muted aria-disabled:data-outside:text-disabled",
  "data-today:font-semibold data-today:shadow-[inset_0_0_0_1px_var(--border-strong)]",
  "data-in-range:rounded-none data-in-range:bg-brand-subtle data-in-range:hover:bg-brand-subtle",
  "data-selected:bg-selected data-selected:font-semibold data-selected:text-on-selected data-selected:shadow-none data-selected:hover:bg-selected",
  "data-range-start:rounded-e-none data-range-end:rounded-s-none",
  "aria-disabled:cursor-not-allowed aria-disabled:text-disabled aria-disabled:line-through aria-disabled:hover:bg-transparent",
);

const toRange = (value: CalendarProps["value"]): DateRange | null =>
  value == null ? null : typeof value === "string" ? { from: value } : value;

/**
 * A month grid for picking a date or a range, in Gregorian or Jalali (Persian: Saturday-first, Persian
 * digits, flowing right to left). Arrows move by day following the reading direction, Page keys by month
 * (Shift: year), Home / End to the week's edges. The title switches to a month list. Values stay ISO.
 */
export function Calendar({
  value,
  onValueChange,
  mode = "single",
  calendar,
  min,
  max,
  disabledDates,
  month,
  onMonthChange,
  months = 1,
  footer,
  autoFocus = false,
  previousLabel,
  nextLabel,
  previousYearLabel,
  nextYearLabel,
  startLabel,
  endLabel,
  className,
}: CalendarProps) {
  const texts = useText(TEXT);
  previousLabel ??= texts.previousLabel;
  nextLabel ??= texts.nextLabel;
  previousYearLabel ??= texts.previousYearLabel;
  nextYearLabel ??= texts.nextYearLabel;
  startLabel ??= texts.startLabel;
  endLabel ??= texts.endLabel;
  const locale = useLocale();
  const system: CalendarSystem = calendar ?? (locale === "fa" ? "persian" : "gregory");
  const today = todayDay();
  const range = toRange(value);
  const fromDay = range ? isoToDay(range.from) : null;
  const toDay = range?.to ? isoToDay(range.to) : null;
  const minDay = min ? isoToDay(min) : null;
  const maxDay = max ? isoToDay(max) : null;

  const [ownMonth, setOwnMonth] = useState(() => monthStart(fromDay ?? today, system));
  const view = monthStart(month ? (isoToDay(month) ?? ownMonth) : ownMonth, system);
  const setView = (day: number) => {
    const start = monthStart(day, system);
    setOwnMonth(start);
    onMonthChange?.(dayToIso(start));
  };

  const [focusDay, setFocusDay] = useState(fromDay ?? today);
  // A value set from outside (Today, a preset, typing) brings its month into view.
  const [seenFrom, setSeenFrom] = useState(fromDay);
  if (fromDay !== seenFrom) {
    setSeenFrom(fromDay);
    if (fromDay !== null && !month) {
      const lastOwn = addMonths(ownMonth, months - 1, system);
      if (fromDay < ownMonth || fromDay >= lastOwn + monthLength(lastOwn, system))
        setOwnMonth(monthStart(fromDay, system));
      setFocusDay(fromDay);
    }
  }
  const [hover, setHover] = useState<number | null>(null);
  const [picking, setPicking] = useState<"days" | "months">("days");
  const gridRef = useRef<HTMLDivElement>(null);
  const moved = useRef(autoFocus);

  const lastView = addMonths(view, months - 1, system);
  const visible = (day: number) => day >= view && day < lastView + monthLength(lastView, system);
  // The roving tab stop must sit on a rendered day of the first month.
  const tabDay = visible(focusDay) ? focusDay : view;

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${tabDay}"]`)?.focus();
  }, [tabDay, picking]);

  const isDisabled = (day: number) =>
    (minDay !== null && day < minDay) ||
    (maxDay !== null && day > maxDay) ||
    !!disabledDates?.(dayToIso(day));

  const pick = (day: number) => {
    if (isDisabled(day)) return;
    setFocusDay(day);
    if (!visible(day)) setView(day);
    if (mode === "single") return onValueChange(dayToIso(day));
    if (fromDay === null || toDay !== null) return onValueChange({ from: dayToIso(day) });
    const [a, b] = day < fromDay ? [day, fromDay] : [fromDay, day];
    onValueChange({ from: dayToIso(a), to: dayToIso(b) });
  };

  const move = (day: number) => {
    moved.current = true;
    setFocusDay(day);
    if (!visible(day)) setView(day < view ? day : addMonths(day, -(months - 1), system));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, day: number) => {
    // The element's own direction, so a local dir="rtl" wrapper is honoured too.
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const ws = weekStart(system);
    const offset = (weekday(day) - ws + 7) % 7;
    const next: Record<string, number> = {
      ArrowRight: day + forward,
      ArrowLeft: day - forward,
      ArrowDown: day + 7,
      ArrowUp: day - 7,
      Home: day - offset,
      End: day + 6 - offset,
      PageDown: addMonths(day, event.shiftKey ? 12 : 1, system),
      PageUp: addMonths(day, event.shiftKey ? -12 : -1, system),
    };
    const target = next[event.key];
    if (target === undefined) return;
    event.preventDefault();
    move(target);
  };

  // Range preview: while the second end is pending, the band follows the pointer or focus.
  const pendingEnd = mode === "range" && fromDay !== null && toDay === null ? (hover ?? null) : null;
  const [bandFrom, bandTo] =
    fromDay === null
      ? [null, null]
      : toDay !== null
        ? [fromDay, toDay]
        : pendingEnd !== null
          ? pendingEnd < fromDay
            ? [pendingEnd, fromDay]
            : [fromDay, pendingEnd]
          : [fromDay, fromDay];

  const weekdays = Array.from({ length: 7 }, (_, index) => 3 + ((weekStart(system) + index) % 7));
  const title = (start: number) => formatDay(start, locale, system, { month: "long", year: "numeric" });

  const renderMonth = (start: number) => {
    const leading = (weekday(start) - weekStart(system) + 7) % 7;
    const first = start - leading;
    return (
      <div role="grid" aria-label={title(start)} className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
        <NaturalWidth className="-mb-0.5" />
        <div role="row" className="grid grid-cols-[repeat(7,minmax(0,1fr))]">
          {weekdays.map((ref) => (
            <span
              key={ref}
              role="columnheader"
              aria-label={formatDay(ref, locale, system, { weekday: "long" })}
              className="grid h-7 place-items-center text-caption text-muted"
            >
              {formatDay(ref, locale, system, { weekday: "narrow" })}
            </span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div key={row} role="row" className="grid grid-cols-[repeat(7,minmax(0,1fr))]">
            {Array.from({ length: 7 }, (_, col) => {
              const day = first + row * 7 + col;
              const outside = toParts(day, system).month !== toParts(start, system).month;
              // In two-month views, a day belongs to the month that owns it; the other shows a blank.
              if (outside && months === 2) return <span key={col} role="gridcell" />;
              const disabled = isDisabled(day);
              const isStart = mode === "range" && bandFrom !== null && day === bandFrom;
              const isEnd = mode === "range" && bandTo !== null && day === bandTo;
              const single = mode === "single" && day === fromDay;
              const inBand = bandFrom !== null && bandTo !== null && day > bandFrom && day < bandTo;
              const squared = bandFrom !== bandTo;
              const label = formatDay(day, locale, system, { dateStyle: "full" });
              return (
                <span key={col} role="gridcell" aria-selected={single || isStart || isEnd || inBand}>
                  <button
                    type="button"
                    data-day={day}
                    tabIndex={day === tabDay ? 0 : -1}
                    aria-label={
                      mode === "range" && (day === fromDay || day === toDay) && fromDay !== toDay
                        ? `${label}, ${day === fromDay ? startLabel : endLabel}`
                        : label
                    }
                    aria-disabled={disabled || undefined}
                    aria-current={day === today ? "date" : undefined}
                    data-today={day === today ? "" : undefined}
                    data-outside={outside ? "" : undefined}
                    data-selected={single || isStart || isEnd ? "" : undefined}
                    data-in-range={inBand && !disabled ? "" : undefined}
                    data-range-start={isStart && squared ? "" : undefined}
                    data-range-end={isEnd && squared ? "" : undefined}
                    onClick={() => pick(day)}
                    onKeyDown={(event) => onKeyDown(event, day)}
                    onFocus={() => {
                      setFocusDay(day);
                      if (mode === "range") setHover(day);
                    }}
                    onPointerEnter={() => mode === "range" && setHover(day)}
                    className={cn(dayButton, (isStart || isEnd) && "relative")}
                  >
                    {formatDay(day, locale, system, { day: "numeric" })}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  const viewParts = toParts(view, system);
  const yearStart = addMonths(view, 1 - viewParts.month, system);
  const prevDisabled = minDay !== null && view - 1 < minDay;
  const nextDisabled = maxDay !== null && addMonths(lastView, 1, system) > maxDay;

  return (
    // Fills the width it is given (days stretch or shrink); in a popover it keeps its natural size.
    <div
      ref={gridRef}
      onPointerLeave={() => setHover(null)}
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3 text-body-sm text-primary", className)}
    >
      {picking === "months" ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label={previousYearLabel}
              onClick={() => setView(addMonths(view, -12, system))}
              className={navButton}
            >
              <Chevron />
            </button>
            <span aria-live="polite" className="text-label font-semibold">
              {formatDay(view, locale, system, { year: "numeric" })}
            </span>
            <button
              type="button"
              aria-label={nextYearLabel}
              onClick={() => setView(addMonths(view, 12, system))}
              className={navButton}
            >
              <Chevron flip />
            </button>
          </div>
          <div className="grid w-full grid-cols-3 gap-1">
            <NaturalWidth className="col-span-3 -mb-1" />
            {Array.from({ length: 12 }, (_, index) => {
              const start = addMonths(yearStart, index, system);
              const current = start === view;
              return (
                <button
                  key={index}
                  type="button"
                  data-day={current ? tabDay : undefined}
                  aria-pressed={current}
                  onClick={() => {
                    moved.current = true;
                    setView(start);
                    setFocusDay(
                      start + Math.min(toParts(focusDay, system).day, monthLength(start, system)) - 1,
                    );
                    setPicking("days");
                  }}
                  className={cn(
                    "h-10 cursor-pointer rounded-full px-2 outline-none transition-colors duration-(--duration-fast)",
                    "hover:bg-hover focus-visible:shadow-focus",
                    current && "bg-selected font-semibold text-on-selected hover:bg-selected",
                  )}
                >
                  {formatDay(start, locale, system, { month: "short" })}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={previousLabel}
              disabled={prevDisabled}
              onClick={() => setView(addMonths(view, -1, system))}
              className={navButton}
            >
              <Chevron />
            </button>
            <div aria-live="polite" className="flex flex-1 justify-around gap-6">
              {Array.from({ length: months }, (_, index) => {
                const start = addMonths(view, index, system);
                return (
                  <button
                    key={start}
                    type="button"
                    onClick={() => {
                      // This button goes away: focus goes to the current month instead of getting lost.
                      moved.current = true;
                      setPicking("months");
                    }}
                    className="cursor-pointer rounded-full px-2 py-1 text-label font-semibold outline-none hover:bg-hover focus-visible:shadow-focus"
                  >
                    {title(start)}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-label={nextLabel}
              disabled={nextDisabled}
              onClick={() => setView(addMonths(view, 1, system))}
              className={navButton}
            >
              <Chevron flip />
            </button>
          </div>
          <div className="flex flex-wrap gap-6">
            {Array.from({ length: months }, (_, index) => (
              <div key={index} className="min-w-0 flex-1 basis-[calc(var(--calendar-day)*7)]">
                {renderMonth(addMonths(view, index, system))}
              </div>
            ))}
          </div>
        </>
      )}
      {footer && (
        // w-0 + min-w-full: the footer never widens the calendar, whatever text it holds.
        <div className="flex w-0 min-w-full flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3">
          {footer}
        </div>
      )}
    </div>
  );
}
