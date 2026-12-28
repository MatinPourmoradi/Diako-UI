import { NumberField } from "@base-ui/react/number-field";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { intlLocale } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { fieldBox, fieldControl, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInInputGroup, useInputGroupDescribedBy } from "./input-group.tsx";

const TEXT = {
  en: {
    decrementLabel: "Decrease",
    incrementLabel: "Increase",
    role: "Number field",
  },
  fa: {
    decrementLabel: "کاهش",
    incrementLabel: "افزایش",
    role: "فیلد عددی",
  },
};

export interface NumberInputProps {
  /** Controlled value; `null` when the field is empty. */
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Shown inside the field at inline-end ("GB", "days"). */
  unit?: ReactNode;
  /** Number formatting (e.g. { style: "percent" }); digits follow the locale. */
  format?: Intl.NumberFormatOptions;
  size?: NonNullable<FieldBoxVariants["size"]>;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  /** Needed when there is no FormField label. */
  "aria-label"?: string;
  decrementLabel?: string;
  incrementLabel?: string;
  className?: string;
}

const STEPPER_SIZE = { sm: "size-6", md: "size-(--control-sm)", lg: "size-(--control-sm)" } as const;

const stepper =
  "inline-grid shrink-0 cursor-pointer place-items-center rounded-control text-secondary " +
  "transition-[background-color,color,scale] duration-(--duration-fast) hover:bg-hover hover:text-primary " +
  "active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus focus-visible:outline-none " +
  "data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled) [&_svg]:size-(--icon-sm)";

const MinusIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  >
    <path d="M5 12h14" />
  </svg>
);
const PlusIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/**
 * A numeric field with − and + steppers (Base UI NumberField): ArrowUp/Down step, holding a stepper repeats,
 * and a stepper disables itself at min or max. Minus comes first, so plus is always nearest inline-end.
 */
export function NumberInput({
  size = "md",
  unit,
  invalid = false,
  required,
  decrementLabel,
  incrementLabel,
  className,
  "aria-label": ariaLabel,
  ...props
}: NumberInputProps) {
  const texts = useText(TEXT);
  decrementLabel ??= texts.decrementLabel;
  incrementLabel ??= texts.incrementLabel;
  const field = useFormField();
  const locale = useLocale();
  const describedBy = useInputGroupDescribedBy();
  const inGroup = useInInputGroup();
  return (
    <NumberField.Root
      {...props}
      required={required}
      locale={intlLocale(locale)}
      className={inGroup ? "flex" : undefined}
    >
      <NumberField.Group
        className={cn(fieldBox({ size }), "pe-1", inGroup && "rounded-[inherit]", className)}
      >
        <NumberField.Input
          aria-label={ariaLabel}
          aria-roledescription={texts.role}
          aria-describedby={describedBy}
          aria-required={required || field.required || undefined}
          {...(invalid && { "aria-invalid": true })}
          className={cn(fieldControl, "h-full tabular-nums")}
        />
        {unit && <span className="shrink-0 text-body-sm whitespace-nowrap text-muted">{unit}</span>}
        <span className="flex shrink-0 gap-0.5">
          <NumberField.Decrement aria-label={decrementLabel} className={cn(stepper, STEPPER_SIZE[size])}>
            <MinusIcon />
          </NumberField.Decrement>
          <NumberField.Increment aria-label={incrementLabel} className={cn(stepper, STEPPER_SIZE[size])}>
            <PlusIcon />
          </NumberField.Increment>
        </span>
      </NumberField.Group>
    </NumberField.Root>
  );
}
