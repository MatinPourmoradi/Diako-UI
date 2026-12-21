import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { useId, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CHECK_SIZE, CHOICE_TEXT, CHOICE_TONE, type ChoiceSize, type ChoiceTone } from "./choice-style.ts";
import { ChoiceLabel } from "./checkbox.tsx";

export interface RadioGroupProps {
  /** The question the options answer; the group's accessible name. */
  legend: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "vertical" | "horizontal";
  /** Disc 16, 20 (default) or 24 px for every radio in the group; the label text follows. */
  size?: ChoiceSize;
  /** Fill colour of the chosen disc. Default follows the selection colour (ink). */
  tone?: ChoiceTone;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export interface RadioProps {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

const discClass = cn(
  "group/radio inline-grid size-(--check-size) shrink-0 cursor-pointer place-items-center rounded-full border",
  "border-field-line bg-field text-on-selected outline-none",
  "transition-[background-color,border-color] duration-(--duration-fast) ease-standard",
  "hover:border-field-line-hover focus-visible:shadow-focus",
  "data-checked:border-selected data-checked:bg-selected",
  "data-disabled:cursor-not-allowed data-disabled:border-default data-disabled:bg-sunken",
  "data-disabled:data-checked:border-disabled data-disabled:data-checked:bg-disabled",
);

/** 2–5 mutually exclusive options, all visible. Arrow keys move the selection, following the reading direction. */
export function RadioGroup({
  legend,
  orientation = "vertical",
  size = "md",
  tone = "default",
  onValueChange,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const legendId = useId();
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <span id={legendId} className="text-label text-field-label">
        {legend}
      </span>
      <BaseRadioGroup
        {...props}
        aria-labelledby={legendId}
        aria-orientation={orientation}
        onValueChange={(value) => onValueChange?.(String(value))}
        className={cn(
          "flex gap-3",
          CHECK_SIZE[size],
          CHOICE_TONE[tone],
          CHOICE_TEXT[size],
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap gap-x-6",
        )}
      >
        {children}
      </BaseRadioGroup>
    </div>
  );
}

export function Radio({ value, label, description, disabled }: RadioProps) {
  return (
    <ChoiceLabel
      label={label}
      description={description}
      control={
        <BaseRadio.Root value={value} disabled={disabled} className={cn(discClass, "mt-px")}>
          {/* The dot scales in with a small overshoot. */}
          <span
            aria-hidden
            className="size-[40%] scale-0 rounded-full bg-current transition-[scale] duration-(--duration-base) ease-spring group-data-checked/radio:scale-100"
          />
        </BaseRadio.Root>
      }
    />
  );
}
