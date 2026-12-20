import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useSeen } from "../../lib/motion.ts";

export interface RankListItem {
  label: ReactNode;
  /** The formatted value shown at inline-end ("12.4k", "38%"). One unit for the whole list. */
  value: ReactNode;
  /** Share of the bar, 0–100. */
  share: number;
}

export interface RankListProps {
  /** Sorted descending; show 5–8 rows and link to the rest. */
  items: RankListItem[];
  tone?: "brand" | "neutral";
  "aria-label"?: string;
  className?: string;
}

/**
 * A ranked list where a tinted bar behind each row shows its share. The bars grow from inline-start,
 * staggered, the first time the list is seen (instantly under reduced motion). The value is the text;
 * the bar is decorative.
 */
export function RankList({ items, tone = "brand", "aria-label": ariaLabel, className }: RankListProps) {
  const ref = useRef<HTMLOListElement>(null);
  const seen = useSeen(ref);
  return (
    <ol
      ref={ref}
      aria-label={ariaLabel}
      className={cn("m-0 flex flex-1 list-none flex-col justify-between gap-1 p-0", className)}
    >
      {items.map((item, index) => (
        <li
          key={index}
          style={
            {
              "--_v": Math.min(100, Math.max(0, item.share)) / 100,
              "--_i": Math.min(index, 12),
            } as CSSProperties
          }
          className="group relative isolate flex h-9 items-center justify-between gap-3 rounded-item px-3 text-body-sm text-primary"
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 -z-1 origin-left rounded-[inherit] transition-[scale,background-color] rtl:origin-right",
              "duration-(--duration-slow) ease-standard delay-[calc(var(--_i)*var(--stagger-step))] motion-reduce:transition-none",
              "group-hover:bg-hover group-hover:delay-0",
              tone === "brand" ? "bg-brand-subtle" : "bg-sunken",
              seen ? "scale-x-(--_v)" : "scale-x-0",
            )}
          />
          <span className="min-w-0 truncate">{item.label}</span>
          <b className="shrink-0 font-medium tabular-nums">{item.value}</b>
        </li>
      ))}
    </ol>
  );
}
