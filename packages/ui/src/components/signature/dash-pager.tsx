import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";
import { formatNumber } from "../../lib/format.ts";

const TEXT = {
  en: {
    label: (position: number) => `Slide ${position}`,
    ariaLabel: "Slides",
  },
  fa: {
    label: (position: number) => `اسلاید ${formatNumber(position, "fa")}`,
    ariaLabel: "اسلایدها",
  },
};

export interface DashPagerProps {
  /** 3–6 positions. */
  count: number;
  index: number;
  onIndexChange: (index: number) => void;
  /** Spoken per position; default "Slide n". */
  label?: (position: number) => string;
  "aria-label"?: string;
  className?: string;
}

/**
 * Dots where the current one stretches into a dash, by scaleX only (no layout change). Inherits the text
 * colour, so it works on ink tiles. Pair it with previous / next buttons for keyboard users.
 */
export function DashPager({
  count,
  index,
  onIndexChange,
  label,
  "aria-label": ariaLabel,
  className,
}: DashPagerProps) {
  const texts = useText(TEXT);
  label ??= texts.label;
  ariaLabel ??= texts.ariaLabel;
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("mt-auto inline-flex items-center gap-0.5 self-start", className)}
    >
      {Array.from({ length: count }, (_, position) => {
        const current = position === index;
        return (
          <button
            key={position}
            type="button"
            aria-label={label(position + 1)}
            aria-current={current || undefined}
            onClick={() => onIndexChange(position)}
            className={cn(
              "grid size-4 cursor-pointer place-items-center rounded-full outline-none focus-visible:shadow-focus",
              "before:h-1.25 before:w-4 before:rounded-full before:transition-[scale,background-color]",
              "before:duration-(--duration-base) before:ease-expo",
              current ? "before:scale-x-100 before:bg-current" : "before:scale-x-32 before:bg-strong",
            )}
          />
        );
      })}
    </div>
  );
}
