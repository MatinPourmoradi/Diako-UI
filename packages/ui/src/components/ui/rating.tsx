import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    starLabel: (stars: number) => `${stars} star${stars === 1 ? "" : "s"}`,
    score: (value: string, max: string) => `${value} of ${max}`,
    rating: "Rating",
  },
  fa: {
    starLabel: (stars: number) => `${formatNumber(stars, "fa")} ستاره`,
    score: (value: string, max: string) => `${value} از ${max}`,
    rating: "امتیاز",
  },
};

export interface RatingProps {
  /** 0–5; 0 means nothing chosen yet. Read-only ratings may be fractional (4.3 shows four stars). */
  value: number;
  /** Omit together with readOnly to only display the score. */
  onValueChange?: (value: number) => void;
  readOnly?: boolean;
  tone?: "amber" | "ink" | "brand" | "danger" | "success";
  /** Number of stars. Default 5. */
  max?: number;
  /** Star size: sm 16 · md 20 (default) · lg 28 px. */
  size?: "sm" | "md" | "lg";
  /** Another filled shape instead of the star, e.g. a heart. */
  icon?: ReactNode;
  /** Text beside the stars ("4.3 · 128 reviews"). Always show the number with read-only stars. */
  label?: ReactNode;
  /** Name of the radio group (input) or the image (read-only). Defaults: "Rating" / "n of 5". */
  "aria-label"?: string;
  /** Accessible name of each star in input mode. Default "1 star", "2 stars"… */
  starLabel?: (count: number) => string;
  disabled?: boolean;
  className?: string;
}

const StarIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-full fill-current">
    <path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9 6.75 19.6l1-5.8L3.5 9.7l5.9-.9z" />
  </svg>
);

const ON = {
  amber: "text-warning",
  ink: "text-primary",
  brand: "text-brand",
  danger: "text-danger",
  success: "text-success",
} as const;

const SIZE = { sm: "size-4", md: "size-5", lg: "size-7" } as const;

/** Wraps a custom icon so it fills like the star: give it fill="currentColor" or a filled shape. */
function Shape({ icon, size }: { icon?: ReactNode; size: keyof typeof SIZE }) {
  return (
    <span aria-hidden className={cn("grid [&_svg]:size-full [&_svg]:fill-current", SIZE[size])}>
      {icon ?? <StarIcon />}
    </span>
  );
}

/**
 * Five stars for showing or collecting a score. Input is a radio group (Base UI RadioGroup: arrows move and
 * choose); hovering previews up to the pointed star. Read-only is one image named by its score. Stars fill
 * from inline-start; input never offers half stars.
 */
export function Rating({
  value,
  onValueChange,
  readOnly = false,
  tone = "amber",
  label,
  "aria-label": ariaLabel,
  starLabel,
  disabled = false,
  max = 5,
  size = "md",
  icon,
  className,
}: RatingProps) {
  const texts = useText(TEXT);
  starLabel ??= texts.starLabel;
  const STARS = Array.from({ length: max }, (_, index) => index + 1);
  const locale = useLocale();
  const [hover, setHover] = useState(0);
  const root = cn("inline-flex items-center gap-0.5 text-(--border-default)", className);
  const valueText = label && <span className="ms-2 text-body-sm text-secondary">{label}</span>;

  if (readOnly || !onValueChange) {
    const filled = Math.floor(value);
    return (
      <span
        role="img"
        aria-label={
          ariaLabel ??
          texts.score(formatNumber(value, locale, { maximumFractionDigits: 1 }), formatNumber(max, locale))
        }
        className={root}
      >
        {STARS.map((n) => (
          <span key={n} className={cn("grid p-0.5", n <= filled && ON[tone])}>
            <Shape icon={icon} size={size} />
          </span>
        ))}
        {valueText}
      </span>
    );
  }

  const shown = (!disabled && hover) || value;
  return (
    <span className={root}>
      <RadioGroup
        aria-label={ariaLabel ?? texts.rating}
        // null keeps the group controlled while nothing is chosen.
        value={value ? String(value) : null}
        onValueChange={(next) => onValueChange(Number(next))}
        disabled={disabled}
        onPointerLeave={() => setHover(0)}
        className="inline-flex gap-0.5"
      >
        {STARS.map((n) => (
          <Radio.Root
            key={n}
            value={String(n)}
            aria-label={starLabel(n)}
            onPointerEnter={() => setHover(n)}
            className={cn(
              "grid cursor-pointer rounded-check p-0.5 outline-none transition-[color,scale] duration-(--duration-fast)",
              "focus-visible:shadow-focus active:scale-(--scale-press) data-disabled:cursor-not-allowed data-disabled:opacity-(--opacity-disabled)",
              n <= shown && ON[tone],
            )}
          >
            <Shape icon={icon} size={size} />
          </Radio.Root>
        ))}
      </RadioGroup>
      {valueText}
    </span>
  );
}
