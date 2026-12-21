import { Field } from "@base-ui/react/field";
import { createContext, useContext, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

interface FormFieldContextValue {
  required: boolean;
  disabled: boolean;
}

const FormFieldContext = createContext<FormFieldContextValue>({ required: false, disabled: false });

/** Lets Diako controls inside a FormField pick up its required state (for aria-required) and disabled. */
export const useFormField = () => useContext(FormFieldContext);

export interface FormFieldProps extends Omit<ComponentProps<"div">, "children"> {
  label: string;
  /** Shows the asterisk and marks the control aria-required. */
  required?: boolean;
  hint?: ReactNode;
  /** Replaces the hint and marks the control invalid. */
  error?: ReactNode;
  /** row: label in a 1fr column beside the control (settings pages); stacks again on phones. */
  layout?: "stack" | "row";
  disabled?: boolean;
  /** The control. Base UI's Field wires its id, label and aria-describedby. */
  children: ReactElement;
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="size-(--icon-sm) shrink-0"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5h.01" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Label, hint and error around one form control. The error replaces the hint (never both), is announced,
 * and rises in gently; the field never shakes.
 */
export function FormField({
  label,
  required = false,
  hint,
  error,
  layout = "stack",
  disabled,
  className,
  children,
  ...props
}: FormFieldProps) {
  return (
    <FormFieldContext value={{ required, disabled: Boolean(disabled) }}>
      <Field.Root
        {...props}
        invalid={Boolean(error)}
        disabled={disabled}
        className={cn(
          "grid min-w-0 gap-1.5",
          layout === "row" && "sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-start sm:gap-x-6",
          className,
        )}
      >
        <Field.Label className={cn("text-label text-field-label", layout === "row" && "sm:pt-2.5")}>
          {label}
          {required && (
            <span aria-hidden className="ms-0.5 text-danger-ink">
              *
            </span>
          )}
        </Field.Label>
        <div className="flex min-w-0 flex-col gap-1.5">
          {children}
          {error ? (
            <Field.Error
              match
              role="alert"
              className="flex animate-rise-in items-center gap-1 text-caption text-danger-ink"
            >
              <ErrorIcon />
              {error}
            </Field.Error>
          ) : (
            hint && <Field.Description className="text-caption text-field-hint">{hint}</Field.Description>
          )}
        </div>
      </Field.Root>
    </FormFieldContext>
  );
}
