import { DirectionProvider } from "@base-ui/react/direction-provider";
import { OTPField } from "@base-ui/react/otp-field";
import { Fragment } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";
import { formatNumber, latinDigits } from "../../lib/format.ts";
import { useFormField } from "./form-field.tsx";

const TEXT = {
  en: {
    ariaLabel: "Verification code",
    cellLabel: (position: number) => `Digit ${position}`,
  },
  fa: {
    ariaLabel: "کد تأیید",
    cellLabel: (position: number) => `رقم ${formatNumber(position, "fa")}`,
  },
};

export interface OTPInputProps {
  length?: 4 | 6;
  value: string;
  onValueChange: (value: string) => void;
  /** Fires when the last cell is filled (typed or pasted). Show a confirming state before acting on it. */
  onComplete?: (value: string) => void;
  invalid?: boolean;
  /** A dash in the middle (after the 3rd of 6, the 2nd of 4). Default true for 6 cells. */
  separator?: boolean;
  /** "numeric" (default) accepts digits only; "alphanumeric" also letters. */
  validation?: "numeric" | "alphanumeric";
  disabled?: boolean;
  name?: string;
  /** Group name. Default "Verification code". */
  "aria-label"?: string;
  /** Accessible name of each cell. Default "Digit 1", "Digit 2"… */
  cellLabel?: (position: number) => string;
  className?: string;
}

const cell = cn(
  "h-14 w-(--otp-cell) min-w-0 rounded-field-area border border-field-line bg-field p-0 text-center text-[20px] font-medium text-on-field",
  "outline-none transition-[border-color,box-shadow] duration-(--duration-fast) hover:border-field-line-hover",
  "focus-visible:border-field-line-focus focus-visible:shadow-focus",
  "group-aria-invalid/otp:border-field-line-invalid group-data-invalid/otp:border-field-line-invalid",
  "disabled:cursor-not-allowed disabled:border-default disabled:bg-field-disabled disabled:text-disabled",
);

/**
 * Four or six single-character cells for a one-time code (Base UI OTPField): typing advances, Backspace
 * goes back, and pasting fills every cell. Always left-to-right, in every locale. autocomplete is
 * one-time-code, so phones offer the code from SMS.
 */
export function OTPInput({
  length = 6,
  value,
  onValueChange,
  onComplete,
  invalid = false,
  separator = length === 6,
  validation = "numeric",
  disabled = false,
  name,
  "aria-label": ariaLabel,
  cellLabel,
  className,
}: OTPInputProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  cellLabel ??= texts.cellLabel;
  const field = useFormField();
  const required = field.required || undefined;
  const half = length / 2;
  // Cells read left to right in every locale, so arrow keys must too: override the panel direction.
  return (
    <DirectionProvider direction="ltr">
      <OTPField.Root
        length={length}
        value={value}
        onValueChange={(next) => onValueChange(next)}
        onValueComplete={onComplete && ((next) => onComplete(next))}
        // Our own validation: the built-in one drops the digits of a Persian keyboard before they can be read.
        validationType="none"
        normalizeValue={(typed) =>
          latinDigits(typed).replace(validation === "numeric" ? /[^0-9]/g : /[^a-zA-Z0-9]/g, "")
        }
        inputMode={validation === "numeric" ? "numeric" : "text"}
        autoComplete="one-time-code"
        disabled={disabled}
        name={name}
        role="group"
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        dir="ltr"
        className={cn("group/otp inline-flex max-w-full gap-2", className)}
      >
        {Array.from({ length }, (_, index) => (
          <Fragment key={index}>
            {separator && index === half && (
              <OTPField.Separator className="h-0.5 w-2 shrink-0 self-center rounded-full bg-(--border-strong)" />
            )}
            {/* Base UI drops aria-label on the first cell; on the rendered input it stays, and a FormField label
                still wins over it. */}
            {index === 0 ? (
              <OTPField.Input
                render={<input aria-label={cellLabel(1)} />}
                aria-required={required}
                className={cell}
              />
            ) : (
              <OTPField.Input aria-label={cellLabel(index + 1)} aria-required={required} className={cell} />
            )}
          </Fragment>
        ))}
      </OTPField.Root>
    </DirectionProvider>
  );
}
