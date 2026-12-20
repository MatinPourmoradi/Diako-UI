import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useSeen } from "../../lib/motion.ts";

export interface RingDatum {
  label: string;
  /** 0–100 */
  value: number;
  /** Already formatted for the locale. */
  display: string;
}

export interface RingStackProps {
  rings: [RingDatum, RingDatum] | [RingDatum, RingDatum, RingDatum];
  /** Shown in the middle (e.g. a total or a word). */
  center?: ReactNode;
  /** All values in one sentence, e.g. "Protected 92%, compliant 78%, patched 64%". */
  "aria-label": string;
  className?: string;
}

/** Outer to inner: chart-1, chart-2, chart-5. */
const RINGS = [
  { radius: 45, stroke: "stroke-chart-1", swatch: "bg-chart-1" },
  { radius: 35, stroke: "stroke-chart-2", swatch: "bg-chart-2" },
  { radius: 25, stroke: "stroke-chart-5", swatch: "bg-chart-5" },
] as const;

/** Each ring starts drawing 120ms after the one outside it. */
const RING_DELAY_MS = 120;

/**
 * Two or three concentric rings comparing ratios, with a value legend. Rings draw outward-in the first time
 * they are seen; pointing at a legend row dims the other rings. Clockwise from 12 o'clock in both directions.
 */
export function RingStack({ rings, center, "aria-label": ariaLabel, className }: RingStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const [focused, setFocused] = useState<number | null>(null);

  return (
    // Fills its box: rings above the legend when narrow, beside it from 28rem; the rings grow up to 16rem.
    <div className={cn("@container flex min-h-0 flex-1 flex-col justify-center", className)}>
      <div className="flex flex-col items-center gap-6 @md:flex-row @md:justify-center">
        <div
          ref={ref}
          role="img"
          aria-label={ariaLabel}
          className="relative aspect-square w-[clamp(10.5rem,70cqi,16rem)] shrink-0 @md:w-[clamp(10.5rem,45cqi,16rem)]"
        >
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            fill="none"
            className="size-full -rotate-90 overflow-visible"
          >
            {rings.map((ring, index) => {
              const { radius, stroke } = RINGS[index] ?? RINGS[0];
              return (
                <g
                  key={ring.label}
                  className={cn(
                    "transition-opacity duration-(--duration-base)",
                    focused !== null && focused !== index && "opacity-40",
                  )}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    pathLength={100}
                    strokeWidth={6}
                    className="stroke-progress-track"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    pathLength={100}
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeDasharray={100}
                    strokeDashoffset={100 - (seen ? Math.min(100, Math.max(0, ring.value)) : 0)}
                    style={{ transitionDelay: `${index * RING_DELAY_MS}ms` }}
                    className={cn(
                      stroke,
                      "transition-[stroke-dashoffset] duration-(--duration-slower) ease-expo",
                    )}
                  />
                </g>
              );
            })}
          </svg>
          {center && (
            <div className="absolute inset-0 grid place-items-center content-center text-center text-caption text-muted">
              {center}
            </div>
          )}
        </div>
        <ul className="grid w-full min-w-40 gap-2 text-body-sm text-secondary @md:w-auto @md:max-w-72 @md:flex-1">
          {rings.map((ring, index) => (
            <li
              key={ring.label}
              onPointerEnter={() => setFocused(index)}
              onPointerLeave={() => setFocused(null)}
              className="flex items-center justify-between gap-4"
            >
              <span className="inline-flex items-center gap-2">
                <i aria-hidden className={cn("size-2.5 rounded-xs", (RINGS[index] ?? RINGS[0]).swatch)} />
                {ring.label}
              </span>
              <b className="font-medium text-primary tabular-nums">{ring.display}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
