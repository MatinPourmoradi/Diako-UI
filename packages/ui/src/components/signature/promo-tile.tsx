import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { RingButton } from "./ring-button.tsx";
import { Tile } from "./tile.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    dismissLabel: "Dismiss",
  },
  fa: {
    dismissLabel: "بستن",
  },
};

export interface PromoTileProps {
  tone?: "brand" | "ink";
  title: string;
  description?: string;
  /** Usually one CtaButton (accent on brand or ink). */
  cta: ReactNode;
  /** Shows a close button; called after the tile has faded out. */
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
}

/** The Diako pill pattern; static, at inline-end, mirrored in RTL. */
function PillPattern() {
  const pills = [
    [20, 12, 90],
    [122, 12, 40],
    [172, 12, 60],
    [0, 40, 48],
    [60, 40, 110],
    [182, 40, 40],
    [30, 68, 130],
    [172, 68, 50],
    [10, 96, 60],
    [82, 96, 44],
    [138, 96, 90],
    [40, 124, 96],
    [148, 124, 70],
  ] as const;
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 160"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 inset-e-0 h-full w-[46%] fill-current opacity-22 rtl:-scale-x-100"
    >
      {pills.map(([x, y, width]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={14} rx={7} />
      ))}
    </svg>
  );
}

/**
 * One contextual prompt in a bento (enable a feature, finish setup): a heading, a sentence and one action
 * on a violet or ink tile. One per page; not for errors or system state.
 */
export function PromoTile({
  tone = "brand",
  title,
  description,
  cta,
  onDismiss,
  dismissLabel,
  className,
}: PromoTileProps) {
  const texts = useText(TEXT);
  dismissLabel ??= texts.dismissLabel;
  const [leaving, setLeaving] = useState(false);
  return (
    <Tile
      tone={tone}
      // Scale and opacity both end here; one of them reports the dismissal.
      onTransitionEnd={(event) =>
        leaving && event.target === event.currentTarget && event.propertyName === "opacity" && onDismiss?.()
      }
      className={cn(
        "overflow-hidden transition-[scale,opacity] duration-(--duration-base) ease-exit",
        leaving && "pointer-events-none scale-96 opacity-0",
        className,
      )}
    >
      <PillPattern />
      <div className="relative flex max-w-[60%] flex-col items-start gap-3">
        <h3 className="text-h3">{title}</h3>
        {description && <p className="text-body opacity-92">{description}</p>}
        {cta}
      </div>
      {onDismiss && (
        <RingButton
          size="sm"
          aria-label={dismissLabel}
          onClick={() => setLeaving(true)}
          className="absolute inset-e-3 top-3 border-current/30 text-current hover:border-current"
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          }
        />
      )}
    </Tile>
  );
}
