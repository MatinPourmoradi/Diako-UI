import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useReveal } from "../../lib/motion.ts";

export interface Milestone {
  id: string;
  label: string;
  /** Shown to assistive tech and as the flag's tooltip; already formatted for the locale. */
  date: string;
  /** ISO date for the <time> element. */
  dateTime?: string;
  /** 0–1 along the track. */
  position: number;
  state?: "past" | "current" | "next";
}

export interface MilestoneTrackProps {
  /** 2–6 milestones; more than six: use Timeline. */
  items: Milestone[];
  "aria-label"?: string;
  className?: string;
}

/** Stem heights cycle so neighbouring flags never collide. */
const STEM_HEIGHTS = ["h-7", "h-12", "h-9", "h-14"] as const;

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
  "aria-label": ariaLabel = "Milestones",
  className,
}: MilestoneTrackProps) {
  const ref = useRef<HTMLOListElement>(null);
  useReveal(ref);
  return (
    <ol
      ref={ref}
      aria-label={ariaLabel}
      dir="ltr"
      data-reveal="pending"
      data-reveal-style="milestones"
      className={cn(
        "relative h-24 min-w-64",
        // The ruler: short ticks every 12px along the base.
        "before:absolute before:inset-x-0 before:bottom-3 before:h-1.5 before:opacity-60",
        "before:bg-[repeating-linear-gradient(90deg,var(--border-strong)_0_1px,transparent_1px_12px)]",
        className,
      )}
    >
      {items.map(({ id, label, date, dateTime, position, state = "past" }, index) => (
        <li
          key={id}
          style={{ insetInlineStart: `${Math.min(1, Math.max(0, position)) * 100}%` }}
          className="absolute bottom-3 grid -translate-x-1/2 justify-items-center"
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
          <span
            data-part="stem"
            aria-hidden
            className={cn("w-0 border-s-2", STEM_HEIGHTS[index % 4], STEM[state])}
          />
          <span aria-hidden className={cn("-mt-1 size-2 rounded-full ring-3 ring-(--tile-bg)", DOT[state])} />
          <time dateTime={dateTime} className="sr-only">
            {date}
            {state === "current" ? " (current)" : state === "next" ? " (next)" : ""}
          </time>
        </li>
      ))}
    </ol>
  );
}
