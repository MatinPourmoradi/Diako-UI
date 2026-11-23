import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface SegmentedControlProps<T extends string = string> {
  /** Up to five short options; time ranges ascend from inline-start. */
  options: readonly { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  /** Drop the sunken track (e.g. under a chart). */
  plain?: boolean;
  "aria-label": string;
  className?: string;
}

/**
 * A compact one-of-several choice for a view's range or mode (1D · 1W · 1M). The selected item jumps; when
 * the change should glide, use SlideToggle. Not for page navigation: use Tabs.
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  plain = false,
  "aria-label": ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      aria-label={ariaLabel}
      value={value}
      onValueChange={(next) => onChange(next as T)}
      className={cn("inline-flex w-fit gap-0.5 rounded-control", !plain && "bg-sunken p-1", className)}
    >
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          className={cn(
            "inline-flex h-(--control-sm) cursor-pointer items-center justify-center rounded-control px-3 text-label-sm",
            "whitespace-nowrap text-secondary outline-none transition-[background-color,color,scale] duration-(--duration-fast)",
            "hover:text-primary active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus",
            "data-checked:bg-selected data-checked:text-on-selected data-checked:hover:bg-selected-hover",
            "data-disabled:cursor-not-allowed data-disabled:text-disabled",
          )}
        >
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
