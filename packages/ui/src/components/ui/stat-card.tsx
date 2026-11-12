import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Figure } from "../signature/figure.tsx";
import { Badge } from "./badge.tsx";
import { Skeleton } from "./skeleton.tsx";

export interface StatCardProps {
  label: ReactNode;
  /** A number counts up on first view and uses locale digits; a string is shown as it is. */
  value: number | string;
  /** Number formatting for a numeric value. */
  format?: Intl.NumberFormatOptions;
  /** The sign is part of the text (+33%, −4%), never colour alone. */
  delta?: { value: string; direction: "up" | "down" | "flat"; "aria-label": string };
  /** A caption under the value (the period, a comparison). */
  meta?: ReactNode;
  /** hero: the one headline figure of a page (72px, centred). */
  size?: "default" | "hero";
  loading?: boolean;
  className?: string;
}

const DELTA_TONE = { up: "up", down: "down", flat: "neutral" } as const;

/**
 * One KPI: label, value and a delta badge. Place it in a Card or directly on a page; on a bento dashboard
 * use StatTile. While loading, skeletons hold the place of the value and the badge.
 */
export function StatCard({
  label,
  value,
  format,
  delta,
  meta,
  size = "default",
  loading = false,
  className,
}: StatCardProps) {
  const hero = size === "hero";
  return (
    <div
      aria-busy={loading || undefined}
      className={cn("flex min-w-0 flex-col gap-2", hero && "items-center text-center", className)}
    >
      <span className="text-body text-secondary">{label}</span>
      <div className={cn("flex flex-wrap items-center gap-2", hero && "justify-center")}>
        {loading ? (
          <>
            <Skeleton shape="title" width={hero ? "12rem" : "6rem"} height={hero ? "4rem" : "1.75rem"} />
            <Skeleton width="3rem" height="1.375rem" />
          </>
        ) : (
          <>
            <Figure value={value} format={format} size={hero ? "hero" : "md"} animate />
            {delta && (
              <Badge tone={DELTA_TONE[delta.direction]} aria-label={delta["aria-label"]}>
                {delta.value}
              </Badge>
            )}
          </>
        )}
      </div>
      {meta && <span className="text-caption text-muted">{meta}</span>}
    </div>
  );
}
