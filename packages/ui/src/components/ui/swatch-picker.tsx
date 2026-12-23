import { useId, type CSSProperties } from "react";
import { cn } from "../../lib/cn.ts";

export interface SwatchOption {
  /** A colour token name, e.g. "chart-1", "brand", "accent". Never a raw colour. */
  token: string;
  /** Colour name, read by screen readers and shown as the hover title ("Violet"). */
  label: string;
  /** Light colour: draw the check dark. */
  light?: boolean;
}

export interface SwatchPickerProps {
  /** Colour token names, e.g. "chart-1". */
  options: SwatchOption[];
  value: string;
  onValueChange: (token: string) => void;
  /** Name of the group ("Series colour"). */
  "aria-label": string;
  /** Form field name; defaults to a generated one. */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * A row of colour discs for choosing one colour: a radio group of native radios, so arrow keys move and
 * choose. Every option is a design token with a colour name; the selected disc gets a check and a ring.
 */
export function SwatchPicker({
  options,
  value,
  onValueChange,
  "aria-label": ariaLabel,
  name,
  disabled = false,
  className,
}: SwatchPickerProps) {
  const fallbackName = useId();
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      className={cn("inline-flex flex-wrap gap-2", className)}
    >
      {options.map((option) => (
        <label
          key={option.token}
          title={option.label}
          style={{ "--_c": `var(--${option.token})` } as CSSProperties}
          className={cn(
            "relative grid size-8 cursor-pointer place-items-center rounded-full bg-(--_c)",
            "transition-[box-shadow,scale] duration-(--duration-fast) active:scale-(--scale-press)",
            "has-checked:shadow-[0_0_0_2px_var(--bg-surface),0_0_0_4px_var(--text-primary)]",
            "has-focus-visible:shadow-focus has-checked:has-focus-visible:shadow-focus",
            "has-disabled:cursor-not-allowed has-disabled:opacity-(--opacity-disabled) has-disabled:active:scale-100",
            option.light ? "text-[#0b0b0d]" : "text-[#fff]",
          )}
        >
          <input
            type="radio"
            name={name ?? fallbackName}
            value={option.token}
            checked={value === option.token}
            onChange={() => onValueChange(option.token)}
            disabled={disabled}
            aria-label={option.label}
            className="peer absolute inset-0 m-0 cursor-[inherit] opacity-0"
          />
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 opacity-0 transition-opacity duration-(--duration-fast) peer-checked:opacity-100"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </label>
      ))}
    </div>
  );
}
