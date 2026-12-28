import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";
import { IconButton } from "./icon-button.tsx";
import { Input } from "./input.tsx";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { latinDigits, localNumber } from "../../lib/format.ts";

const TEXT = {
  en: {
    edit: (name: string) => `Edit ${name.toLowerCase()}`,
    saveLabel: "Save",
    cancelLabel: "Cancel",
  },
  fa: {
    edit: (name: string) => `ویرایش ${name}`,
    saveLabel: "ذخیره",
    cancelLabel: "انصراف",
  },
};

export interface InlineEditProps {
  value: string;
  /** Called with the trimmed new value. Return a promise to show the saving state; a rejection keeps the field open and shows its message. */
  onSave: (value: string) => void | Promise<void>;
  /** Name of the value ("Name"): labels the field. The read state is announced as "Edit name, <value>". */
  "aria-label": string;
  /** Return an error message to block saving. */
  validate?: (value: string) => string | undefined;
  /** "number" shows and accepts Persian digits in fa; `value` and `onSave` keep 0–9. */
  type?: "text" | "number";
  /** Shown in the read state when value is empty. */
  placeholder?: ReactNode;
  /** Accessible name of the read-state button. Default "Edit <aria-label>". */
  editLabel?: string;
  saveLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  className?: string;
}

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const PencilIcon = ({ className }: { className?: string }) => (
  <svg {...svg} className={className}>
    <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svg}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const CloseIcon = () => (
  <svg {...svg}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/**
 * Text that becomes a small field when clicked, with save and cancel. Enter saves, Escape cancels; both return
 * focus to the text. It inherits the surrounding type style, so it works in a heading or a table cell.
 * For more than one field, open a Drawer instead.
 */
export function InlineEdit({
  value,
  onSave,
  "aria-label": ariaLabel,
  validate,
  type = "text",
  placeholder,
  editLabel,
  saveLabel,
  cancelLabel,
  disabled = false,
  className,
}: InlineEditProps) {
  const texts = useText(TEXT);
  editLabel ??= texts.edit(ariaLabel);
  saveLabel ??= texts.saveLabel;
  cancelLabel ??= texts.cancelLabel;
  // A native number input refuses Persian digits, so in fa the field is a text one with a number keyboard.
  const persianNumber = useLocale() === "fa" && type === "number";
  const shown = persianNumber ? localNumber(value) : value;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const readRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef(false);
  const errorId = useId();

  useEffect(() => {
    if (editing) {
      // select() alone does not move focus in every browser (Safari).
      inputRef.current?.focus();
      inputRef.current?.select();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      readRef.current?.focus();
    }
  }, [editing]);

  const start = () => {
    setDraft(value);
    setError(undefined);
    setEditing(true);
  };
  const close = () => {
    returnFocus.current = true;
    setEditing(false);
  };

  const save = async () => {
    if (saving) return;
    const next = draft.trim();
    if (next === value) return close();
    const message = validate?.(next);
    if (message) return setError(message);
    setSaving(true);
    try {
      await onSave(next);
      close();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      setSaving(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void save();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (!saving) close();
    }
  };

  if (!editing) {
    return (
      <button
        ref={readRef}
        type="button"
        disabled={disabled}
        onClick={start}
        aria-label={`${editLabel}, ${shown}`}
        className={cn(
          "group -mx-2 inline-flex min-h-(--control-sm) max-w-full cursor-text items-center gap-2 rounded-item px-2",
          "text-start font-[inherit] text-primary transition-colors duration-(--duration-fast) outline-none",
          "hover:bg-hover focus-visible:shadow-focus disabled:cursor-default disabled:hover:bg-transparent",
          className,
        )}
      >
        <span className={cn("min-w-0 truncate", !value && "text-muted")}>{shown || placeholder}</span>
        <PencilIcon
          className={cn(
            "size-(--icon-sm) shrink-0 text-muted opacity-0 transition-opacity duration-(--duration-fast)",
            "group-hover:opacity-100 group-focus-visible:opacity-100 group-disabled:hidden",
          )}
        />
      </button>
    );
  }

  return (
    <span className={cn("inline-flex max-w-full flex-col gap-1", className)}>
      <span className="inline-flex items-center gap-1.5" style={{ "--_len": draft.length } as CSSProperties}>
        <Input
          ref={inputRef}
          size="sm"
          type={persianNumber ? "text" : type}
          inputMode={persianNumber ? "decimal" : undefined}
          value={persianNumber ? localNumber(draft) : draft}
          onChange={(event) => {
            if (saving) return;
            const typed = event.target.value;
            setDraft(
              persianNumber
                ? latinDigits(typed)
                    .replace(/[٫/]/g, ".")
                    .replace(/[^\d.-]/g, "")
                : typed,
            );
            setError(undefined);
          }}
          onKeyDown={onKeyDown}
          aria-busy={saving || undefined}
          invalid={Boolean(error)}
          aria-label={ariaLabel}
          aria-describedby={error ? errorId : undefined}
          className="w-[clamp(8rem,calc(var(--_len)*1ch+5rem),24rem)]"
        />
        <IconButton size="sm" icon={<CheckIcon />} aria-label={saveLabel} loading={saving} onClick={save} />
        <IconButton
          size="sm"
          variant="ghost"
          icon={<CloseIcon />}
          aria-label={cancelLabel}
          disabled={saving}
          onClick={close}
        />
      </span>
      {error && (
        <span id={errorId} role="alert" className="animate-rise-in text-caption text-danger-ink">
          {error}
        </span>
      )}
    </span>
  );
}
