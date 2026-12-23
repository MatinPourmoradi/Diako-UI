import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { CSSProperties } from "react";
import { cn } from "../../lib/cn.ts";

export interface SlideToggleProps<T extends string = string> {
  /** 2–5 short options of similar length. More than five: Select. */
  options: readonly { value: T; label: string }[];
  value: T;
  onValueChange: (value: T) => void;
  "aria-label": string;
  className?: string;
}

/**
 * A segmented choice whose ink thumb slides between options instead of jumping (Base UI RadioGroup: arrow
 * keys follow the reading direction). One thumb moves by `translate` × --hl-dir, so option 1 is always at
 * inline-start. No press scale: the thumb is the feedback.
 */
export function SlideToggle<T extends string = string>({
  options,
  value,
  onValueChange,
  "aria-label": ariaLabel,
  className,
}: SlideToggleProps<T>) {
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const style = { "--slide-n": options.length, "--slide-i": index } as CSSProperties;

  return (
    <RadioGroup
      aria-label={ariaLabel}
      value={value}
      onValueChange={(next) => onValueChange(next as T)}
      style={style}
      className={cn(
        "relative isolate inline-grid auto-cols-[minmax(4rem,1fr)] grid-flow-col rounded-[calc(var(--radius-control)+0.25rem)] bg-sunken p-1",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 inset-s-1 -z-1 w-[calc((100%-0.5rem)/var(--slide-n))] rounded-control bg-selected",
          "translate-x-[calc(var(--slide-i)*100%*var(--hl-dir))] transition-[translate] duration-(--duration-slow) ease-expo",
        )}
      />
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          className={cn(
            "inline-flex h-(--control-sm) cursor-pointer items-center justify-center rounded-control px-3 text-label-sm whitespace-nowrap text-secondary outline-none",
            "transition-colors duration-(--duration-base) hover:text-primary focus-visible:shadow-focus",
            "data-checked:text-on-selected data-checked:hover:text-on-selected",
          )}
        >
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
