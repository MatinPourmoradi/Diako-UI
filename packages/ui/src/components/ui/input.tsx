import { Input as BaseInput } from "@base-ui/react/input";
import { useRef, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { mergeRefs } from "../../lib/merge-refs.ts";
import { fieldBox, fieldControl, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { Kbd } from "./kbd.tsx";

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
  readOnly,
  required,
  className,
  inputClassName,
  ...props
}: InputProps) {
  const field = useFormField();
  const describedBy = useInputGroupDescribedBy(props["aria-describedby"]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Clicking the box's padding or icons focuses the input, like a native field.
  const focusInput = (event: MouseEvent<HTMLSpanElement>) => {
    if (event.target !== inputRef.current) {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <span className={cn(fieldBox({ variant, size }), "cursor-text", className)} onMouseDown={focusInput}>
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
        className={cn(fieldControl, "h-full", inputClassName)}
      />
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
