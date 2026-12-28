import { useState } from "react";
import { cn } from "../../lib/cn.ts";
import { Input, type InputProps } from "./input.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    showLabel: "Show password",
    hideLabel: "Hide password",
    levels: ["Weak", "Fair", "Good", "Strong"],
  },
  fa: {
    showLabel: "نمایش رمز عبور",
    hideLabel: "پنهان کردن رمز عبور",
    levels: ["ضعیف", "متوسط", "خوب", "قوی"],
  },
};

export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

export interface PasswordInputProps extends Omit<InputProps, "type" | "action" | "leadingIcon"> {
  /** 0 hides the meter; 1 weak … 4 strong. Show it when setting a password, never on sign-in. */
  strength?: PasswordStrength;
  /** The word for the current level; defaults to Weak / Fair / Good / Strong. */
  strengthLabel?: string;
  showLabel?: string;
  hideLabel?: string;
}

const LEVELS: Record<Exclude<PasswordStrength, 0>, string> = {
  1: "bg-danger",
  2: "bg-warning",
  3: "bg-info",
  4: "bg-chart-positive",
};

const svgProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const LockIcon = () => (
  <svg {...svgProps}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
const EyeIcon = () => (
  <svg {...svgProps}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.75" />
  </svg>
);
const EyeOffIcon = () => (
  <svg {...svgProps}>
    <path d="M10.6 5.6A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C3.9 8.4 2.5 12 2.5 12S6 18.5 12 18.5c1.9 0 3.5-.6 4.9-1.5M3 3l18 18M9.9 9.9a2.75 2.75 0 0 0 4.2 4.2" />
  </svg>
);

function StrengthMeter({ strength, label }: { strength: Exclude<PasswordStrength, 0>; label?: string }) {
  const texts = useText(TEXT);
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="grid flex-1 grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={cn(
              "h-1 rounded-full transition-colors duration-(--duration-base)",
              step <= strength ? LEVELS[strength] : "bg-progress-track",
            )}
          />
        ))}
      </span>
      {/* The level is always a word, never colour alone. */}
      <span aria-live="polite" className="min-w-12 text-end text-caption text-secondary">
        {label ?? texts.levels[strength - 1]}
      </span>
    </div>
  );
}

/**
 * A password field with a show / hide toggle and an optional four-step strength meter.
 * The value is always LTR; paste is never blocked.
 */
export function PasswordInput({
  strength = 0,
  strengthLabel,
  showLabel,
  hideLabel,
  size,
  ...props
}: PasswordInputProps) {
  const texts = useText(TEXT);
  showLabel ??= texts.showLabel;
  hideLabel ??= texts.hideLabel;
  const [visible, setVisible] = useState(false);
  const toggle = (
    <button
      type="button"
      aria-pressed={visible}
      aria-label={visible ? hideLabel : showLabel}
      disabled={props.disabled}
      onClick={() => setVisible((value) => !value)}
      className={cn(
        "-me-2 inline-grid shrink-0 cursor-pointer place-items-center rounded-control text-muted",
        "transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus focus-visible:outline-none",
        size === "sm" ? "size-6" : "size-(--control-sm)",
      )}
    >
      {visible ? <EyeOffIcon /> : <EyeIcon />}
    </button>
  );

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <Input
        {...props}
        size={size}
        type={visible ? "text" : "password"}
        dir="ltr"
        leadingIcon={<LockIcon />}
        action={toggle}
      />
      {strength !== 0 && <StrengthMeter strength={strength} label={strengthLabel} />}
    </div>
  );
}
