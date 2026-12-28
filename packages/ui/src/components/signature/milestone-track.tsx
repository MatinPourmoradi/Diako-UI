import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useReveal } from "../../lib/motion.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    ariaLabel: "Milestones",
    current: "current",
    next: "next",
  },
  fa: {
    ariaLabel: "نقاط عطف",
    current: "فعلی",
    next: "بعدی",
  },
};

export interface Milestone {
  id: string;
  label: string;
  /** Shown to assistive tech and as the flag's tooltip; already formatted for the locale. */
  date: string;
  /** ISO date for the <time> element. */
  dateTime?: string;
  /** 0–1 along the track; if any position is above 1, all are read as 0–100. */
  position: number;
  state?: "past" | "current" | "next";
}

export interface MilestoneTrackProps {
  /** 2–6 milestones; more than six: use Timeline. */
  items: Milestone[];
  /** Read out after the date of a current or next milestone. Defaults "current" / "next". */
  stateLabels?: { current?: string; next?: string };
  "aria-label"?: string;
  className?: string;
}

/** Flag heights, as shares of the track, cycle so neighbouring flags never collide. */
const FLAG_HEIGHTS = [0.45, 0.85, 0.6, 1] as const;

const FLAG = {
  past: "bg-sunken text-secondary",
  current: "bg-brand text-on-brand",
  next: "bg-transparent text-secondary ring-1 ring-strong ring-inset",
} as const;
const STEM = {
  past: "border-strong",
  current: "border-brand",
  next: "border-dashed border-strong",
} as const;
const DOT = { past: "bg-strong", current: "bg-brand", next: "bg-strong" } as const;

/**
 * A few dated milestones as flags on stems along a ruler. Time runs left to right in both directions. It is
 * an ordered list of dated events; the drawing sits on top. Stems grow and flags fade in, 80ms apart.
 */
export function MilestoneTrack({
  items,
  stateLabels,
  "aria-label": ariaLabel,
  className,
}: MilestoneTrackProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  const ref = useRef<HTMLOListElement>(null);
  useReveal(ref);
  const spoken = { past: undefined, current: texts.current, next: texts.next, ...stateLabels };
  const scale = items.some((item) => item.position > 1) ? 100 : 1;
  return (
    <ol
      ref={ref}
      aria-label={ariaLabel}
      dir="ltr"
      data-reveal="pending"
      data-reveal-style="milestones"
      className={cn(
        // Grows with its box: the ruler stays at the bottom, the stems stretch.
        "relative min-h-28 min-w-64 flex-1",
        // The ruler: short ticks every 12px along the base.
        "before:absolute before:inset-x-0 before:bottom-3 before:h-1.5 before:opacity-60",
        "before:bg-[repeating-linear-gradient(90deg,var(--border-strong)_0_1px,transparent_1px_12px)]",
        className,
      )}
    >
      {items.map(({ id, label, date, dateTime, position, state = "past" }, index) => (
        <li
          key={id}
          style={{
            insetInlineStart: `${Math.min(1, Math.max(0, position / scale)) * 100}%`,
            height: `calc(${(FLAG_HEIGHTS[index % 4] ?? 1) * 100}% - 0.75rem)`,
          }}
          className="absolute bottom-3 flex -translate-x-1/2 flex-col items-center"
        >
          <span
            data-part="flag"
            title={date}
            className={cn(
              "rounded-full px-2 py-0.5 text-caption font-semibold whitespace-nowrap",
              FLAG[state],
            )}
          >
            {label}
          </span>
          <span data-part="stem" aria-hidden className={cn("min-h-3 w-0 flex-1 border-s-2", STEM[state])} />
          <span aria-hidden className={cn("-mt-1 size-2 rounded-full ring-3 ring-(--tile-bg)", DOT[state])} />
          <time dateTime={dateTime} className="sr-only">
            {date}
            {spoken[state] && ` (${spoken[state]})`}
          </time>
        </li>
      ))}
    </ol>
  );
}
