import { Field } from "@base-ui/react/field";
import { useState, type ChangeEvent, type ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { fieldBox, fieldControl } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";

export interface TextareaProps extends ComponentProps<"textarea"> {
  invalid?: boolean;
  /** Grows with its content (CSS field-sizing) up to 20rem, instead of a manual resize handle. */
  autoGrow?: boolean;
  /** Soft limit: shows "n / max", and past it the counter turns red and the field becomes invalid. */
  maxCount?: number;
  /** Classes for the native textarea; `className` styles the box. */
  textareaClassName?: string;
}

/** Announce the count only near the limit, so typing is not narrated key by key. */
const ANNOUNCE_FROM = 0.9;

/** Multi-line text field, with optional auto-grow and a character counter at inline-end (locale digits). */
export function Textarea({
  invalid = false,
  autoGrow = false,
  maxCount,
  required,
  className,
  textareaClassName,
  onChange,
  ...props
}: TextareaProps) {
  const field = useFormField();
  const locale = useLocale();
  const [typedLength, setTypedLength] = useState(() => String(props.defaultValue ?? "").length);
  const length = props.value === undefined ? typedLength : String(props.value).length;
  const over = maxCount !== undefined && length > maxCount;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setTypedLength(event.target.value.length);
    onChange?.(event);
  };

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className={cn(fieldBox({ shape: "area" }), className)}>
        <Field.Control
          render={
            <textarea
              {...props}
              required={required}
              aria-required={required || field.required || undefined}
              {...((invalid || over) && { "aria-invalid": true })}
              onChange={handleChange}
              className={cn(
                fieldControl,
                "min-h-18 leading-(--text-body--line-height)",
                autoGrow ? "max-h-80 resize-none [field-sizing:content]" : "resize-y",
                textareaClassName,
              )}
            />
          }
        />
      </div>
      {maxCount !== undefined && (
        <p
          aria-live={length >= maxCount * ANNOUNCE_FROM ? "polite" : "off"}
          className={cn("self-end text-caption tabular-nums", over ? "text-danger-ink" : "text-field-hint")}
        >
          {formatNumber(length, locale)} / {formatNumber(maxCount, locale)}
        </p>
      )}
    </div>
  );
}
