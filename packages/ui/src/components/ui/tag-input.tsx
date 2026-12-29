import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Input as BaseInput } from "@base-ui/react/input";
import {
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";
import { highlightMatch, keepOnEscape, useLabelFilter } from "./combobox.tsx";
import { useFormField } from "./form-field.tsx";
import { CheckIcon, listItemClass, listPopupClass } from "./select.tsx";
import { CloseIcon } from "./status-icons.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";
import { formatNumber } from "../../lib/format.ts";

const TEXT = {
  en: {
    countLabel: (count: number) => `${count} selected`,
    removeLabel: (tag: string) => `Remove ${tag}`,
    emptyText: "No results",
  },
  fa: {
    countLabel: (count: number) => `${formatNumber(count, "fa")} انتخاب‌شده`,
    removeLabel: (tag: string) => `حذف ${tag}`,
    emptyText: "نتیجه‌ای پیدا نشد",
  },
};

export interface TagInputOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface TagInputProps {
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Restricts tags to these options and opens a filtering list; omit for free text. */
  options?: TagInputOption[];
  placeholder?: string;
  /** Free text: a tag that fails stays, shown as invalid (danger), so the user can fix or remove it. */
  validate?: (tag: string) => boolean;
  /** No more tags are added after this many. */
  max?: number;
  /** Marks the whole field invalid. */
  invalid?: boolean;
  disabled?: boolean;
  name?: string;
  /** Needed when there is no FormField label. */
  "aria-label"?: string;
  /** Announced count. Default "n selected". */
  countLabel?: (count: number) => string;
  /** Each chip's remove button. Default "Remove x". */
  removeLabel?: (tag: string) => string;
  emptyText?: string;
  className?: string;
}

/** Enter, comma and the Persian comma add a tag; pasted lists split on the same separators. */
const SEPARATORS = /[,،\n]/;

const box = cn(
  "flex min-h-(--control-md) w-full min-w-0 flex-wrap items-center gap-1.5 rounded-[var(--radius-box,var(--radius-field-area))] border border-field-line bg-field px-2 py-1",
  "cursor-text text-body text-on-field transition-[border-color] duration-(--duration-fast) hover:border-field-line-hover",
  "focus-within:border-field-line-focus focus-within:shadow-focus",
  "has-[[aria-invalid=true]]:border-field-line-invalid!",
  "has-disabled:cursor-not-allowed has-disabled:border-default! has-disabled:bg-field-disabled! has-disabled:text-disabled",
);

const chip = cn(
  "inline-flex h-7 max-w-full min-w-0 items-center gap-0.5 rounded-full border border-default bg-raised ps-3 pe-0.5",
  "text-label-sm whitespace-nowrap text-primary transition-[background-color,border-color,box-shadow] duration-(--duration-fast)",
);
const chipInvalid = "border-danger-subtle bg-danger-subtle text-danger-ink";
const chipRemove = cn(
  "grid size-6 shrink-0 cursor-pointer place-items-center rounded-full opacity-72 outline-none",
  "transition-[opacity,background-color] duration-(--duration-fast) hover:bg-current/15 hover:opacity-100 focus-visible:shadow-focus",
);
const input =
  "h-7.5 min-w-20 flex-1 bg-transparent px-1.5 outline-none placeholder:text-field-placeholder disabled:cursor-not-allowed";

/**
 * A field holding several values as removable chips. Free text: Enter or comma adds (trimmed, no
 * duplicates); Backspace on an empty input selects the last chip, a second Backspace removes it. With
 * options, a Base UI Combobox list restricts the values. Chips flow from inline-start and wrap.
 */
export function TagInput(props: TagInputProps) {
  return props.options ? <OptionTags {...props} options={props.options} /> : <FreeTags {...props} />;
}

function Count({ id, count, label }: { id: string; count: number; label: (count: number) => string }) {
  return (
    <span id={id} className="sr-only" aria-live="polite">
      {label(count)}
    </span>
  );
}

function FreeTags({
  value,
  onValueChange,
  placeholder,
  validate,
  max = Infinity,
  invalid = false,
  disabled: ownDisabled = false,
  name,
  "aria-label": ariaLabel,
  countLabel,
  removeLabel,
  className,
}: TagInputProps) {
  const texts = useText(TEXT);
  countLabel ??= texts.countLabel;
  removeLabel ??= texts.removeLabel;
  const field = useFormField();
  const disabled = ownDisabled || field.disabled;
  const countId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [armed, setArmed] = useState(false);
  const full = value.length >= max;

  const add = (raw: string[]) => {
    const next = [...value];
    for (const tag of raw.map((part) => part.trim())) {
      if (tag && !next.includes(tag) && next.length < max) next.push(tag);
    }
    if (next.length !== value.length) onValueChange(next);
    setDraft("");
  };
  const remove = (tag: string) => {
    onValueChange(value.filter((other) => other !== tag));
    inputRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter" || event.key === "," || event.key === "،") {
      if (draft.trim()) event.preventDefault();
      if (event.key !== "Enter") event.preventDefault();
      add([draft]);
    } else if (event.key === "Backspace" && !draft && value.length) {
      // A full field is read-only, and there some browsers take Backspace for "go back a page".
      event.preventDefault();
      if (armed) {
        onValueChange(value.slice(0, -1));
        setArmed(false);
      } else setArmed(true);
      return;
    }
    setArmed(false);
  };

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData.getData("text");
    if (!SEPARATORS.test(text)) return;
    event.preventDefault();
    add([draft, ...text.split(SEPARATORS)]);
  };

  // Clicking the box's padding focuses the input, like a native field.
  const focusInput = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <div className={cn(box, className)} onMouseDown={focusInput}>
      {value.map((tag, index) => {
        const bad = validate ? !validate(tag) : false;
        return (
          <span
            key={tag}
            className={cn(chip, bad && chipInvalid, armed && index === value.length - 1 && "shadow-focus")}
          >
            <span className="truncate">{tag}</span>
            {!disabled && (
              <button
                type="button"
                aria-label={removeLabel(tag)}
                onClick={() => remove(tag)}
                className={chipRemove}
              >
                <CloseIcon className="size-3.5" />
              </button>
            )}
          </span>
        );
      })}
      {/* Base UI's Input, so a FormField around it names and describes it. */}
      <BaseInput
        ref={inputRef}
        value={draft}
        onChange={(event) => {
          const text = event.target.value;
          // Phone keyboards report no key for a comma, so it is caught in the text too.
          if (SEPARATORS.test(text)) add(text.split(SEPARATORS));
          else setDraft(text);
          setArmed(false);
        }}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        onBlur={() => {
          setArmed(false);
          if (draft.trim()) add([draft]);
        }}
        placeholder={full ? undefined : placeholder}
        readOnly={full}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-describedby={countId}
        aria-required={field.required || undefined}
        {...((invalid || value.some((tag) => validate && !validate(tag))) && { "aria-invalid": true })}
        className={input}
      />
      {name && value.map((tag) => <input key={tag} type="hidden" name={name} value={tag} />)}
      <Count id={countId} count={value.length} label={countLabel} />
    </div>
  );
}

function OptionTags({
  value,
  onValueChange,
  options,
  placeholder,
  max = Infinity,
  invalid = false,
  disabled: ownDisabled = false,
  name,
  "aria-label": ariaLabel,
  countLabel,
  removeLabel,
  emptyText,
  className,
}: TagInputProps & { options: TagInputOption[] }) {
  const texts = useText(TEXT);
  countLabel ??= texts.countLabel;
  removeLabel ??= texts.removeLabel;
  emptyText ??= texts.emptyText;
  const container = useOverlayContainer();
  const field = useFormField();
  const disabled = ownDisabled || field.disabled;
  const countId = useId();
  const [query, setQuery] = useState("");
  const filter = useLabelFilter();
  // In the order they were picked; a value that is not (or no longer) an option keeps its chip.
  const selected = value.map(
    (tag) => options.find((option) => option.value === tag) ?? { value: tag, label: tag },
  );
  const full = selected.length >= max;

  return (
    <BaseCombobox.Root<TagInputOption, true>
      multiple
      items={options}
      value={selected}
      onValueChange={(next, details) => {
        if (!keepOnEscape(details)) onValueChange(next.slice(0, max).map((option) => option.value));
      }}
      onInputValueChange={(next, details) => {
        if (!keepOnEscape(details)) setQuery(next);
      }}
      itemToStringLabel={(option) => option.label}
      filter={filter}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={disabled}
      name={name}
    >
      <BaseCombobox.Chips className={cn(box, className)}>
        <BaseCombobox.Value>
          {(chips: TagInputOption[]): ReactNode =>
            chips.map((option) => (
              <BaseCombobox.Chip
                key={option.value}
                className={cn(chip, "outline-none focus-visible:shadow-focus")}
              >
                <span className="truncate">{option.label}</span>
                <BaseCombobox.ChipRemove aria-label={removeLabel(option.label)} className={chipRemove}>
                  <CloseIcon className="size-3.5" />
                </BaseCombobox.ChipRemove>
              </BaseCombobox.Chip>
            ))
          }
        </BaseCombobox.Value>
        <BaseCombobox.Input
          placeholder={full ? undefined : placeholder}
          aria-label={ariaLabel}
          aria-describedby={countId}
          aria-required={field.required || undefined}
          {...(invalid && { "aria-invalid": true })}
          className={input}
        />
        <Count id={countId} count={selected.length} label={countLabel} />
      </BaseCombobox.Chips>
      <BaseCombobox.Portal container={container}>
        <BaseCombobox.Positioner sideOffset={4} align="start" className="z-(--z-dropdown) outline-none">
          <BaseCombobox.Popup className={listPopupClass}>
            <BaseCombobox.Empty className="px-3 py-4 text-center text-body-sm text-muted empty:hidden">
              {emptyText}
            </BaseCombobox.Empty>
            <BaseCombobox.List>
              {(option: TagInputOption) => (
                <BaseCombobox.Item
                  key={option.value}
                  value={option}
                  disabled={option.disabled || (full && !value.includes(option.value))}
                  className={listItemClass}
                >
                  <span className="truncate">{highlightMatch(option.label, query)}</span>
                  <BaseCombobox.ItemIndicator className="inline-flex size-(--icon-sm) shrink-0">
                    <CheckIcon />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
