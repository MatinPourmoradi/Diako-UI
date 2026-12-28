import { Input as BaseInput } from "@base-ui/react/input";
import { useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { mergeRefs } from "../../lib/merge-refs.ts";
import { fieldBox, fieldControl, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { Kbd } from "./kbd.tsx";
import { CloseIcon } from "./status-icons.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    clearLabel: "Clear",
  },
  fa: {
    clearLabel: "پاک کردن",
  },
};

export interface InputProps extends Omit<ComponentProps<"input">, "size"> {
  /** outline in forms; soft (borderless) only for search and toolbars. */
  variant?: NonNullable<FieldBoxVariants["variant"]>;
  size?: NonNullable<FieldBoxVariants["size"]>;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Unit or helper text inside the field at inline-end ("GB", "per month"). */
  affix?: ReactNode;
  /** Keyboard hint at inline-end, e.g. ["Mod", "K"]. */
  kbd?: string | string[];
  /** Interactive control at inline-end (e.g. the PasswordInput toggle). Unlike the icons, it is not hidden from assistive tech. */
  action?: ReactNode;
  invalid?: boolean;
  /** Shows × at inline-end while the field has text. Uncontrolled fields clear themselves; controlled ones
   * clear in onClear. */
  clearable?: boolean;
  onClear?: () => void;
  /** The clear button's name. Default "Clear". */
  clearLabel?: string;
  /** Corner shape. Default follows radius-field (a pill). */
  radius?: "default" | "full" | "md" | "sm" | "none";
  /** Classes for the native input; `className` styles the box. */
  inputClassName?: string;
}

function LockIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

const slot = "inline-flex shrink-0 text-muted";

const RADIUS = {
  default: "",
  full: "rounded-full",
  md: "rounded-md",
  sm: "rounded-sm",
  none: "rounded-none",
} as const;

/**
 * Single-line text field in the pill shape. Wrap it in FormField for a label and messages, or give it an
 * aria-label (search). For emails, URLs, codes and phone numbers pass dir="ltr", even in a Persian form.
 */
export function Input({
  ref,
  variant,
  size,
  leadingIcon,
  trailingIcon,
  action,
  affix,
  kbd,
  invalid = false,
  clearable = false,
  onClear,
  clearLabel,
  radius = "default",
  readOnly,
  required,
  className,
  inputClassName,
  ...props
}: InputProps) {
  const texts = useText(TEXT);
  clearLabel ??= texts.clearLabel;
  const field = useFormField();
  const describedBy = useInputGroupDescribedBy(props["aria-describedby"]);
  const inputRef = useRef<HTMLInputElement>(null);
  // Uncontrolled fields: track whether there is text, so the clear button can show.
  const [typed, setTyped] = useState(() => String(props.defaultValue ?? "") !== "");
  const filled = props.value !== undefined ? String(props.value) !== "" : typed;
  const showClear = clearable && filled && !readOnly && !props.disabled;

  const clear = () => {
    if (props.value === undefined && inputRef.current) {
      inputRef.current.value = "";
      setTyped(false);
    }
    onClear?.();
    inputRef.current?.focus();
  };

  // Clicking the box's padding or icons focuses the input, like a native field.
  const focusInput = (event: MouseEvent<HTMLSpanElement>) => {
    if (event.target !== inputRef.current) {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <span
      className={cn(fieldBox({ variant, size }), RADIUS[radius], "cursor-text", className)}
      onMouseDown={focusInput}
    >
      {leadingIcon && (
        <span aria-hidden className={slot}>
          {leadingIcon}
        </span>
      )}
      <BaseInput
        {...props}
        ref={mergeRefs(ref, inputRef)}
        readOnly={readOnly}
        required={required}
        aria-required={required || field.required || undefined}
        aria-describedby={describedBy}
        {...(invalid && { "aria-invalid": true })}
        onChange={(event) => {
          setTyped(event.currentTarget.value !== "");
          props.onChange?.(event);
        }}
        className={cn(fieldControl, "h-full", inputClassName)}
      />
      {showClear && (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={clear}
          className="-me-1 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-muted outline-none transition-[background-color,color] duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus"
        >
          <CloseIcon className="size-3.5" />
        </button>
      )}
      {affix && <span className="shrink-0 text-body-sm whitespace-nowrap text-muted">{affix}</span>}
      {kbd && <Kbd keys={kbd} aria-hidden />}
      {trailingIcon && (
        <span aria-hidden className={slot}>
          {trailingIcon}
        </span>
      )}
      {action}
      {readOnly && (
        <span className={slot}>
          <LockIcon />
        </span>
      )}
    </span>
  );
}
