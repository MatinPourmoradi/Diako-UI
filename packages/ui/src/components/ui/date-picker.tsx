import { Input as BaseInput } from "@base-ui/react/input";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { useRef, useState, type ReactNode } from "react";
import {
  dayToIso,
  formatNumeric,
  isoToDay,
  parseNumeric,
  today,
  type CalendarSystem,
} from "../../lib/calendar.ts";
import { cn } from "../../lib/cn.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { Button } from "./button.tsx";
import { Calendar, type CalendarProps } from "./calendar.tsx";
import { fieldBox, fieldControl, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { popupMotion } from "./select.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

const TEXT = {
  en: {
    openLabel: "Choose date",
    todayLabel: "Today",
    applyLabel: "Apply",
    cancelLabel: "Cancel",
  },
  fa: {
    openLabel: "انتخاب تاریخ",
    todayLabel: "امروز",
    applyLabel: "تأیید",
    cancelLabel: "انصراف",
  },
};

export interface DatePickerProps {
  /** ISO date; undefined or "" while empty. */
  value?: string;
  /** Receives an ISO date, or "" when the field is cleared. */
  onValueChange: (value: string) => void;
  /** "persian" renders Jalali, Saturday-first. Defaults from locale. */
  calendar?: CalendarSystem;
  min?: string;
  max?: string;
  disabledDates?: (iso: string) => boolean;
  /** Today / Cancel / Apply under the calendar; a day click then only marks the draft. */
  showFooter?: boolean;
  /** Default: the format, "yyyy/mm/dd". */
  placeholder?: string;
  size?: NonNullable<FieldBoxVariants["size"]>;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Submits the value with the form, always as an ISO date (not the text shown). */
  name?: string;
  id?: string;
  /** Needed when there is no FormField label. */
  "aria-label"?: string;
  openLabel?: string;
  todayLabel?: string;
  applyLabel?: string;
  cancelLabel?: string;
  /** Names of the calendar's previous and next buttons, e.g. { previousLabel: "ماه قبل" }. */
  calendarLabels?: Pick<CalendarProps, "previousLabel" | "nextLabel" | "previousYearLabel" | "nextYearLabel">;
  className?: string;
}

export const CalendarIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

/** The calendar popup surface shared by DatePicker and DateRangePicker. */
export const calendarPopupClass = cn(
  "max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-popover border border-menu-line bg-menu p-4 shadow-popover outline-none",
  popupMotion,
);

/**
 * A date field that opens a month calendar (Base UI Popover); Gregorian for en, Jalali for fa. The field
 * is also typeable: "yyyy/mm/dd" in the active calendar, Persian or Latin digits, committed on Enter or
 * blur. Values are ISO dates; formatting happens at the edge.
 */
export function DatePicker({
  value,
  onValueChange,
  calendar,
  min,
  max,
  disabledDates,
  showFooter = false,
  placeholder,
  size = "md",
  invalid = false,
  disabled: ownDisabled = false,
  required,
  name,
  id,
  "aria-label": ariaLabel,
  openLabel,
  todayLabel,
  applyLabel,
  cancelLabel,
  calendarLabels,
  className,
}: DatePickerProps) {
  const texts = useText(TEXT);
  openLabel ??= texts.openLabel;
  todayLabel ??= texts.todayLabel;
  applyLabel ??= texts.applyLabel;
  cancelLabel ??= texts.cancelLabel;
  const container = useOverlayContainer();
  const locale = useLocale();
  const field = useFormField();
  const disabled = ownDisabled || field.disabled;
  const describedBy = useInputGroupDescribedBy();
  const system: CalendarSystem = calendar ?? (locale === "fa" ? "persian" : "gregory");
  const day = value ? isoToDay(value) : null;
  const shown = day === null ? "" : formatNumeric(day, locale, system);

  const [open, setOpen] = useState(false);
  const [text, setText] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | undefined>(value);
  const [typedInvalid, setTypedInvalid] = useState(false);
  const boxRef = useRef<HTMLSpanElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const allowed = (iso: string) => !(min && iso < min) && !(max && iso > max) && !disabledDates?.(iso);

  const commitText = () => {
    if (text === null) return;
    const trimmed = text.trim();
    if (!trimmed) {
      setTypedInvalid(false);
      if (value) onValueChange("");
    } else {
      const parsed = parseNumeric(trimmed, system);
      const iso = parsed === null ? null : dayToIso(parsed);
      if (iso && allowed(iso)) {
        setTypedInvalid(false);
        if (iso !== value) onValueChange(iso);
      } else {
        setTypedInvalid(true);
        return;
      }
    }
    setText(null);
  };

  // The popup is portalled: it copies the field's direction, so a local dir="rtl" wrapper carries over.
  const [popupDir, setPopupDir] = useState<string>();
  const onOpenChange = (next: boolean) => {
    if (next) {
      setDraft(value);
      if (boxRef.current) setPopupDir(getComputedStyle(boxRef.current).direction);
    }
    setOpen(next);
  };

  const formatHint = system === "persian" && locale === "fa" ? "سال/ماه/روز" : "yyyy/mm/dd";

  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <span ref={boxRef} className={cn(fieldBox({ size }), "pe-1", className)}>
        {name && <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />}
        {/* Base UI's Input, so a FormField around it names and describes it. */}
        <BaseInput
          id={id}
          value={text ?? shown}
          onChange={(event) => setText(event.target.value)}
          onBlur={commitText}
          onKeyDown={(event) => {
            if (event.key === "Enter") commitText();
            if (event.key === "ArrowDown" && event.altKey) onOpenChange(true);
          }}
          placeholder={placeholder ?? formatHint}
          disabled={disabled}
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-required={required || field.required || undefined}
          {...((invalid || typedInvalid) && { "aria-invalid": true })}
          className={cn(fieldControl, "h-full tabular-nums rtl:text-end")}
        />
        <BasePopover.Trigger
          disabled={disabled}
          aria-label={openLabel}
          className={cn(
            "inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted outline-none",
            "transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus",
            "data-popup-open:text-primary",
          )}
        >
          <CalendarIcon />
        </BasePopover.Trigger>
      </span>
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner
          anchor={boxRef}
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
            aria-label={openLabel}
            // Focus lands on the selected day (or today), never on the first chevron.
            initialFocus={() =>
              popupRef.current?.querySelector<HTMLElement>("[data-day][tabindex='0']") ?? true
            }
            className={calendarPopupClass}
          >
            <Calendar
              {...calendarLabels}
              value={showFooter ? draft : value}
              onValueChange={(next) => {
                const iso = next as string;
                if (showFooter) return setDraft(iso);
                setText(null);
                setTypedInvalid(false);
                onValueChange(iso);
                setOpen(false);
              }}
              calendar={system}
              min={min}
              max={max}
              disabledDates={disabledDates}
              footer={
                showFooter && (
                  <FooterButtons
                    today={
                      <Button size="sm" variant="ghost" onClick={() => setDraft(dayToIso(today()))}>
                        {todayLabel}
                      </Button>
                    }
                  >
                    <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
                      {cancelLabel}
                    </Button>
                    <Button
                      size="sm"
                      disabled={!draft}
                      onClick={() => {
                        if (draft) {
                          setText(null);
                          setTypedInvalid(false);
                          onValueChange(draft);
                        }
                        setOpen(false);
                      }}
                    >
                      {applyLabel}
                    </Button>
                  </FooterButtons>
                )
              }
            />
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

function FooterButtons({ today: todayButton, children }: { today: ReactNode; children: ReactNode }) {
  return (
    <>
      {todayButton}
      <span className="flex gap-2">{children}</span>
    </>
  );
}
