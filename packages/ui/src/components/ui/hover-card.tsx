import { PreviewCard } from "@base-ui/react/preview-card";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { popoverSurfaceClass } from "./popover.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

export interface HoverCardProps {
  /** A link to the person or record; the card only previews what that page shows. */
  trigger: ReactElement;
  /** ms of hover before it opens. Default 500. Focus opens it too. */
  openDelay?: number;
  /** ms it stays after the pointer leaves. Default 200. */
  closeDelay?: number;
  side?: "top" | "bottom";
  /** Avatar, name, a line of text and HoverCardStats. No forms or destructive actions. */
  children: ReactNode;
  className?: string;
}

/** Fades and shifts travel-sm away from the trigger. */
const motion = cn(
  "transition-[opacity,translate] duration-(--duration-base) ease-enter",
  "data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-ending-style:ease-exit",
  "data-[side=top]:data-starting-style:translate-y-(--travel-sm)",
  "data-[side=bottom]:data-starting-style:-translate-y-(--travel-sm)",
);

/**
 * A preview card for a person or record link: opens after 500ms of hover or on focus, closes 200ms after the
 * pointer leaves (Base UI PreviewCard). Supplementary only: everything in it must be on the linked page.
 */
export function HoverCard({
  trigger,
  openDelay = 500,
  closeDelay = 200,
  side = "bottom",
  children,
  className,
}: HoverCardProps) {
  const container = useOverlayContainer();
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger delay={openDelay} closeDelay={closeDelay} render={trigger} />
      <PreviewCard.Portal container={container}>
        <PreviewCard.Positioner side={side} sideOffset={8} collisionPadding={16} className="z-(--z-dropdown)">
          <PreviewCard.Popup className={cn(popoverSurfaceClass, motion, className)}>
            {children}
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}

export interface HoverCardStat {
  label: string;
  value: ReactNode;
}

/** A row of small figures, e.g. 12 devices · 3 open requests. */
export function HoverCardStats({ stats, className }: { stats: HoverCardStat[]; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap gap-x-5 gap-y-1 text-body-sm text-muted", className)}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex gap-1">
          {/* The number is drawn first; in the markup a term always comes before its description. */}
          <dt className="order-last">{stat.label}</dt>
          <dd className="font-semibold text-primary">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
