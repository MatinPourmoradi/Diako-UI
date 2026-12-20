import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useDirection } from "../../lib/diako-provider.tsx";
import { OverlayHeader, backdropClass, footerClass, surfaceClass } from "./overlay.tsx";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /**
   * end (default) · start (mobile sidebar) · top · bottom (a sheet). start and end are logical, so they
   * mirror in RTL. While closing it keeps the side it opened from.
   */
  side?: "start" | "end" | "top" | "bottom";
  /** Actions at inline-end, fixed below the scrolling body. */
  footer?: ReactNode;
  children?: ReactNode;
  /** The close button's name. Default "Close". */
  closeLabel?: string;
}

/**
 * Off-screen: its own size plus the gap, toward its edge. --hl-dir flips the inline sides in RTL.
 * Written out in full so Tailwind can see every class.
 */
const SIDE = {
  end: {
    viewport: "justify-end",
    popup: "h-full w-full sm:w-(--drawer-width) sm:max-w-[50vw] max-sm:rounded-none",
    motion:
      "translate-x-[var(--drawer-swipe-movement-x,0px)] data-starting-style:translate-x-[calc((100%+var(--gap-bento))*var(--hl-dir))] data-ending-style:translate-x-[calc((100%+var(--gap-bento))*var(--hl-dir))]",
  },
  start: {
    viewport: "justify-start",
    popup: "h-full w-full sm:w-(--drawer-width) sm:max-w-[50vw] max-sm:rounded-none",
    motion:
      "translate-x-[var(--drawer-swipe-movement-x,0px)] data-starting-style:translate-x-[calc((100%+var(--gap-bento))*var(--hl-dir)*-1)] data-ending-style:translate-x-[calc((100%+var(--gap-bento))*var(--hl-dir)*-1)]",
  },
  top: {
    viewport: "flex-col justify-start",
    popup: "max-h-[85dvh] w-full max-sm:rounded-t-none",
    motion:
      "translate-y-[var(--drawer-swipe-movement-y,0px)] data-starting-style:translate-y-[calc((100%+var(--gap-bento))*-1)] data-ending-style:translate-y-[calc((100%+var(--gap-bento))*-1)]",
  },
  bottom: {
    viewport: "flex-col justify-end",
    popup: "max-h-[85dvh] w-full max-sm:rounded-b-none",
    motion:
      "translate-y-[var(--drawer-swipe-movement-y,0px)] data-starting-style:translate-y-[calc((100%+var(--gap-bento))*1)] data-ending-style:translate-y-[calc((100%+var(--gap-bento))*1)]",
  },
} as const;

/**
 * A panel from any edge for record details, filters and long forms (Base UI Drawer: focus trap, Escape,
 * focus return, swipe toward its edge to dismiss). It floats gap-bento from the viewport; on phones it meets
 * the edges.
 */
export function Drawer({
  open,
  onOpenChange,
  title,
  side = "end",
  footer,
  children,
  closeLabel = "Close",
}: DrawerProps) {
  const dir = useDirection();
  // Follow `side` only while open: callers often reset it on close, which would move the exit animation.
  const [shown, setShown] = useState(side);
  if (open && side !== shown) setShown(side);
  const inline = shown === "start" || shown === "end";
  const swipe = inline
    ? (shown === "end") === (dir === "ltr")
      ? "right"
      : "left"
    : shown === "top"
      ? "up"
      : "down";
  const { viewport, popup, motion } = SIDE[shown];

  return (
    <BaseDrawer.Root open={open} onOpenChange={(next) => onOpenChange(next)} swipeDirection={swipe}>
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className={backdropClass} />
        <BaseDrawer.Viewport
          className={cn("pointer-events-none fixed inset-0 z-(--z-modal) flex sm:p-(--gap-bento)", viewport)}
        >
          <BaseDrawer.Popup
            className={cn(
              surfaceClass,
              "pointer-events-auto",
              popup,
              "transition-[translate] duration-(--duration-slow) ease-enter",
              "data-ending-style:duration-(--duration-base) data-ending-style:ease-exit data-swiping:transition-none",
              motion,
            )}
          >
            <OverlayHeader
              parts={{ Title: BaseDrawer.Title, Close: BaseDrawer.Close }}
              title={title}
              closeLabel={closeLabel}
              className="items-center border-b border-subtle px-6 py-5"
            />
            <BaseDrawer.Content className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto p-6 text-body">
              {children}
            </BaseDrawer.Content>
            {footer && <div className={cn(footerClass, "border-t border-subtle px-6 py-4")}>{footer}</div>}
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}
