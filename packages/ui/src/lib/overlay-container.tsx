import { createContext, useContext, useState, type ComponentProps } from "react";
import { cn } from "./cn.ts";

const OverlayContainerContext = createContext<HTMLElement | null>(null);

export type OverlayContainerProps = ComponentProps<"div">;

/**
 * A region that keeps its overlays to itself: dialogs, menus, tooltips and toasts inside it open within its
 * edges instead of over the whole page. For embedded previews and side-by-side panels. A dialog in here covers
 * only the region, so it does not lock the rest of the page.
 */
export function OverlayContainer({ className, children, ...props }: OverlayContainerProps) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  return (
    <div
      ref={setNode}
      // Layout containment makes this box the frame that `fixed` children measure from.
      className={cn("relative isolate overflow-clip contain-layout", className)}
      {...props}
    >
      {/* Overlays read the element on their first render, so they wait for it. */}
      <OverlayContainerContext value={node}>{node && children}</OverlayContainerContext>
    </div>
  );
}

/** Where overlays render: the nearest OverlayContainer, or undefined for the page. */
export const useOverlayContainer = (): HTMLElement | undefined =>
  useContext(OverlayContainerContext) ?? undefined;
