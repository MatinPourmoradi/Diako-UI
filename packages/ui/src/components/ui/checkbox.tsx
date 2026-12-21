import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CHECK_SIZE, CHOICE_TEXT, CHOICE_TONE, type ChoiceSize, type ChoiceTone } from "./choice-style.ts";
import { useFormField } from "./form-field.tsx";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** A parent of mixed children: shows a dash. */
  indeterminate?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  /** Required when there is no visible label (e.g. a table row checkbox). */
  "aria-label"?: string;
  /** Box 16, 20 (default) or 24 px; the label text follows. */
  size?: ChoiceSize;
  /** Fill colour when checked. Default follows the selection colour (ink). */
  tone?: ChoiceTone;
  /** Strike the label through while checked (task lists). */
  lineThrough?: boolean;
  className?: string;
}

/** The 20px box. Exported for ChoiceCard and table selection, which draw their own label. */
export const checkBoxClass = cn(
  "group/check inline-grid size-(--check-size) shrink-0 cursor-pointer place-items-center rounded-check border",
  "border-field-line bg-field text-transparent outline-none",
  "transition-[background-color,border-color,color] duration-(--duration-fast) ease-standard",
  "hover:border-field-line-hover focus-visible:shadow-focus",
  "data-checked:animate-check-pop data-checked:border-selected data-checked:bg-selected data-checked:text-on-selected",
  "data-indeterminate:border-selected data-indeterminate:bg-selected data-indeterminate:text-on-selected",
  "aria-invalid:border-field-line-invalid data-invalid:border-field-line-invalid",
  "data-disabled:cursor-not-allowed data-disabled:border-default data-disabled:bg-sunken",
  "data-disabled:data-checked:border-disabled data-disabled:data-checked:bg-disabled",
);

/** The tick draws itself 40ms after the box pops (stroke-dashoffset on a pathLength="1" path). */
const tickClass =
  "[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] delay-40 duration-(--duration-base) " +
  "ease-expo group-data-checked/check:[stroke-dashoffset:0]";

function Marks() {
  return (
    <BaseCheckbox.Indicator keepMounted className="inline-grid size-[70%] place-items-center">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="col-start-1 row-start-1 size-full group-data-indeterminate/check:hidden"
      >
        <path pathLength={1} d="M5 12.5 10 17.5 19 7" className={tickClass} />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        className="col-start-1 row-start-1 hidden size-full group-data-indeterminate/check:block"
      >
        <path d="M6 12h12" />
      </svg>
    </BaseCheckbox.Indicator>
  );
}

/** Shared label layout for Checkbox, Radio and Switch: control at inline-start, text and description beside it. */
export function ChoiceLabel({
  control,
  label,
  description,
  className,
}: {
  control: ReactNode;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  if (!label) return control;
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-start gap-3 text-body text-primary",
        "has-data-disabled:cursor-not-allowed has-data-disabled:text-disabled",
        className,
      )}
    >
      {control}
      <span className="flex flex-col">
        <span data-choice-label>{label}</span>
        {description && <span className="text-caption text-muted">{description}</span>}
      </span>
    </label>
  );
}

/** An independent on/off choice. For a setting that applies immediately, use Switch. */
export function Checkbox({
  label,
  description,
  invalid = false,
  required,
  size = "md",
  tone = "default",
  lineThrough = false,
  className,
  ...props
}: CheckboxProps) {
  const field = useFormField();
  return (
    <ChoiceLabel
      label={label}
      description={description}
      className={cn(
        CHOICE_TEXT[size],
        lineThrough &&
          "has-data-checked:[&_[data-choice-label]]:text-muted has-data-checked:[&_[data-choice-label]]:line-through",
        className,
      )}
      control={
        <BaseCheckbox.Root
          {...props}
          required={required}
          aria-required={required || field.required || undefined}
          {...(invalid && { "aria-invalid": true })}
          className={cn(checkBoxClass, CHECK_SIZE[size], CHOICE_TONE[tone], label ? "mt-px" : className)}
        >
          <Marks />
        </BaseCheckbox.Root>
      }
    />
  );
}
