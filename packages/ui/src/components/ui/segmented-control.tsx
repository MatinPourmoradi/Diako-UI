import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CHOICE_TONE, type ChoiceTone } from "./choice-style.ts";

export interface SegmentedControlProps<T extends string = string> {
  /** Up to five short options; time ranges ascend from inline-start. */
  options: readonly { value: T; label: ReactNode; icon?: ReactNode; disabled?: boolean }[];
  value: T;
  onChange: (value: T) => void;
  /** Drop the sunken track (e.g. under a chart). */
  plain?: boolean;
  /** Item height: sm 32 (default) · md 40 · lg 48 px. */
  size?: "sm" | "md" | "lg";
  /** Items share the row equally. */
  fullWidth?: boolean;
  /** Colour of the selected item. Default follows the selection colour. */
  tone?: ChoiceTone;
  disabled?: boolean;
  "aria-label": string;
  className?: string;
}

const SIZE = {
  sm: "h-(--control-sm) px-3 text-label-sm",
  md: "h-(--control-md) px-4 text-label",
  lg: "h-(--control-lg) px-5 text-label",
} as const;

/**
 * A compact one-of-several choice for a view's range or mode (1D · 1W · 1M). The selected item jumps; when
 * the change should glide, use SlideToggle. Not for page navigation: use Tabs.
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  plain = false,
  size = "sm",
  fullWidth = false,
  tone = "default",
  disabled = false,
  "aria-label": ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      aria-label={ariaLabel}
      value={value}
      onValueChange={(next) => onChange(next as T)}
      disabled={disabled}
      className={cn(
        "inline-flex w-fit gap-0.5 rounded-control",
        !plain && "rounded-[calc(var(--radius-control)+0.25rem)] bg-sunken p-1",
        fullWidth && "flex w-full",
        CHOICE_TONE[tone],
        className,
      )}
    >
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-control [&_svg]:size-(--icon-sm) [&_svg]:stroke-[1.5]",
            SIZE[size],
            fullWidth && "flex-1",
            "whitespace-nowrap text-secondary outline-none transition-[background-color,color,scale] duration-(--duration-fast)",
            "hover:text-primary active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus",
            "data-checked:bg-selected data-checked:text-on-selected data-checked:hover:bg-selected-hover",
            "data-disabled:cursor-not-allowed data-disabled:text-disabled",
          )}
        >
          {option.icon && (
            <span aria-hidden className="inline-flex">
              {option.icon}
            </span>
          )}
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
