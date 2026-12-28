import { useRef } from "react";
import { cn } from "../../lib/cn.ts";
import { useSeen } from "../../lib/motion.ts";

export interface OrbitGaugeProps {
  /** 0–100 */
  value: number;
  /** The value as shown, already formatted for the locale ("84%", "۸۴٪"). */
  display: string;
  label: string;
  /** md 168px · sm 112px. */
  size?: "sm" | "md";
  className?: string;
}

const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

/**
 * One headline ratio as an object: an ink disc with a tick ring and a single arc. The arc starts at 12
 * o'clock and runs clockwise in both directions; it draws from 0 the first time it is seen and eases to new
 * values (stroke-dashoffset on a pathLength="100" circle).
 */
export function OrbitGauge({ value, display, label, size = "md", className }: OrbitGaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const shown = seen ? clampPercent(value) : 0;

  return (
    <div
      ref={ref}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clampPercent(value)}
      aria-valuetext={display}
      aria-label={label}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full bg-tile-ink text-on-tile-ink",
        size === "md" ? "size-(--gauge)" : "size-28",
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 100 100" fill="none" className="absolute inset-0 size-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="47"
          pathLength={100}
          strokeWidth={1.2}
          strokeDasharray="0.4 2.1"
          className="stroke-gauge-track"
        />
        <circle cx="50" cy="50" r="40" pathLength={100} strokeWidth={3} className="stroke-gauge-track" />
        <circle
          cx="50"
          cy="50"
          r="40"
          pathLength={100}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={100}
          strokeDashoffset={100 - shown}
          className="stroke-gauge-arc transition-[stroke-dashoffset] duration-(--duration-slower) ease-expo"
        />
      </svg>
      <span aria-hidden className="relative grid justify-items-center">
        <b
          className={cn(
            "font-medium tabular-nums rtl:proportional-nums",
            size === "md" ? "text-stat" : "text-stat-sm",
          )}
        >
          {display}
        </b>
        <span className="text-caption opacity-72">{label}</span>
      </span>
    </div>
  );
}
