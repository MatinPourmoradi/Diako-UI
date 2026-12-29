import { Field } from "@base-ui/react/field";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { useCallback, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { formatDay, isoToDay, type CalendarSystem } from "../../lib/calendar.ts";
import { cn } from "../../lib/cn.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { Button } from "./button.tsx";
import { Calendar, type DateRange } from "./calendar.tsx";
import { CalendarIcon, calendarPopupClass, type DatePickerProps } from "./date-picker.tsx";
import { fieldBox } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { listItemClass } from "./select.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

const TEXT = {
  en: {
    placeholder: "Select dates",
    required: "required",
    presetsLabel: "Presets",
    applyLabel: "Apply",
    cancelLabel: "Cancel",
  },
  fa: {
    placeholder: "انتخاب بازه",
    required: "الزامی",
    presetsLabel: "بازه‌های آماده",
    applyLabel: "تأیید",
    cancelLabel: "انصراف",
  },
};

export interface DateRangeValue {
  from: string;
  to: string;
}

export interface DateRangePreset {
  id: string;
  label: string;
  range: () => DateRangeValue;
}

export interface DateRangePickerProps extends Omit<
  DatePickerProps,
  "value" | "onValueChange" | "openLabel" | "todayLabel" | "name"
> {
  value?: DateRangeValue;
  onValueChange: (value: DateRangeValue) => void;
  /** Submits both ISO dates with the form under this one name, start first (`formData.getAll(name)`). */
  name?: string;
  /** Quick ranges at inline-start ("Last 7 days"…); picking one applies it at once. */
  presets?: DateRangePreset[];
  /** 2 (default): two months where they fit side by side, from 672px, or 896px with presets; else one. */
  months?: 1 | 2;
  startLabel?: string;
  endLabel?: string;
  presetsLabel?: string;
}

/** Where two months fit side by side; the presets next to them need room too. */
const WIDE = "(min-width: 42rem)";
const WIDE_WITH_PRESETS = "(min-width: 56rem)";
const useMatch = (query: string) =>
  useSyncExternalStore(
    useCallback(
      (notify: () => void) => {
        const media = window.matchMedia(query);
        media.addEventListener("change", notify);
        return () => media.removeEventListener("change", notify);
      },
      [query],
    ),
    () => window.matchMedia(query).matches,
    () => true,
  );

/**
 * Presets beside a calendar for choosing a start and an end date. The first click sets the start, hovering
 * previews the band, the second click sets the end (an earlier end is swapped, never rejected). Only a
 * complete range is emitted. Two months where they fit side by side, else one; under 640px
 * the presets are above it.
 */
export function DateRangePicker({
  value,
  onValueChange,
  presets,
  calendar,
  min,
  max,
  disabledDates,
  showFooter = false,
  placeholder,
  months = 2,
  size = "md",
  invalid = false,
  disabled: ownDisabled = false,
  required,
  name,
  id,
  "aria-label": ariaLabel,
  startLabel,
  endLabel,
  presetsLabel,
  applyLabel,
  cancelLabel,
  calendarLabels,
  className,
}: DateRangePickerProps) {
  const texts = useText(TEXT);
  placeholder ??= texts.placeholder;
  presetsLabel ??= texts.presetsLabel;
  applyLabel ??= texts.applyLabel;
  cancelLabel ??= texts.cancelLabel;
  const container = useOverlayContainer();
  const locale = useLocale();
  const field = useFormField();
  const disabled = ownDisabled || field.disabled;
  const valueId = useId();
  const describedBy = useInputGroupDescribedBy();
  const wide = useMatch(presets?.length ? WIDE_WITH_PRESETS : WIDE);
  const system: CalendarSystem = calendar ?? (locale === "fa" ? "persian" : "gregory");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(value);
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [popupDir, setPopupDir] = useState<string>();

  const format = (iso: string) => {
    const day = isoToDay(iso);
    return day === null ? iso : formatDay(day, locale, system, { dateStyle: "medium" });
  };
  const label = value ? `${format(value.from)} – ${format(value.to)}` : null;
  const activePreset = presets?.find((preset) => {
    const range = preset.range();
    return value && range.from === value.from && range.to === value.to;
  });

  const apply = (range: DateRangeValue) => {
    onValueChange(range);
    setOpen(false);
  };

  const onPresetKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 };
    const step = keys[event.key];
    if (!step) return;
    event.preventDefault();
    const items = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=option]") ?? [],
    );
    const at = items.indexOf(event.currentTarget);
    items[(at + step + items.length) % items.length]?.focus();
  };

  return (
    <BasePopover.Root
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setDraft(value);
          // The popup is portalled: it copies the trigger's direction (a local dir="rtl" carries over).
          if (triggerRef.current) setPopupDir(getComputedStyle(triggerRef.current).direction);
        }
        setOpen(next);
      }}
    >
      {name &&
        value &&
        [value.from, value.to].map((iso, index) => (
          <input key={index} type="hidden" name={name} value={iso} disabled={disabled} />
        ))}
      {/* Field.Control, so a FormField around it names and describes the button. */}
      <Field.Control
        ref={triggerRef}
        // A label replaces the button's text as its name, so the name is made of both: "Period, 1 May – 7 May".
        render={(props) => {
          const label = props["aria-labelledby"] ?? (ariaLabel && props.id);
          return <BasePopover.Trigger {...props} aria-labelledby={label && `${label} ${valueId}`} />;
        }}
        id={id}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        {...(invalid && { "aria-invalid": true })}
        className={cn(
          fieldBox({ size }),
          "cursor-pointer justify-between text-start outline-none data-popup-open:border-field-line-focus data-popup-open:shadow-focus",
          className,
        )}
      >
        <span
          id={valueId}
          className={cn("min-w-0 flex-1 truncate tabular-nums", !label && "text-field-placeholder")}
        >
          {label ?? placeholder}
          {/* A button may not be aria-required, so its name says it. */}
          {(required || field.required) && <span className="sr-only">, {texts.required}</span>}
        </span>
        <span className="inline-flex shrink-0 text-muted">
          <CalendarIcon />
        </span>
      </Field.Control>
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={16}
          // On a phone neither side may have room: then it slides over the field and stays whole on the screen.
          sticky
          className="z-(--z-dropdown) outline-none"
        >
          <BasePopover.Popup
            ref={popupRef}
            dir={popupDir}
            aria-label={ariaLabel ?? placeholder}
            initialFocus={() =>
              popupRef.current?.querySelector<HTMLElement>("[data-day][tabindex='0']") ?? true
            }
            className={cn(calendarPopupClass, "flex flex-col gap-4 p-0 sm:flex-row sm:gap-0")}
          >
            {presets && presets.length > 0 && (
              <div
                role="listbox"
                aria-label={presetsLabel}
                className={cn(
                  "flex flex-wrap gap-1 border-b border-subtle p-3",
                  "sm:grid sm:min-w-37 sm:content-start sm:gap-0.5 sm:border-e sm:border-b-0",
                )}
              >
                {presets.map((preset, index) => {
                  const selected = preset === activePreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      tabIndex={selected || (!activePreset && index === 0) ? 0 : -1}
                      data-selected={selected ? "" : undefined}
                      onKeyDown={onPresetKey}
                      onClick={() => apply(preset.range())}
                      className={cn(listItemClass, "cursor-pointer text-body-sm focus-visible:shadow-focus")}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="p-4">
              <Calendar
                {...calendarLabels}
                mode="range"
                value={draft}
                onValueChange={(next) => {
                  const range = next as DateRange;
                  setDraft(range);
                  if (range.to && !showFooter) apply({ from: range.from, to: range.to });
                }}
                calendar={system}
                min={min}
                max={max}
                disabledDates={disabledDates}
                months={wide ? months : 1}
                startLabel={startLabel}
                endLabel={endLabel}
                footer={
                  showFooter && (
                    <>
                      {/* Its own full-width line, always present: the layout never shifts as the range fills in. */}
                      <span className="basis-full truncate text-body-sm text-muted tabular-nums">
                        {draft ? `${format(draft.from)} – ${draft.to ? format(draft.to) : "…"}` : "–"}
                      </span>
                      <span className="ms-auto flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
                          {cancelLabel}
                        </Button>
                        <Button
                          size="sm"
                          disabled={!draft?.to}
                          onClick={() => draft?.to && apply({ from: draft.from, to: draft.to })}
                        >
                          {applyLabel}
                        </Button>
                      </span>
                    </>
                  )
                }
              />
            </div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
