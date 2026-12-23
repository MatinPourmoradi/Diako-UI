import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { popupMotion } from "./select.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

export interface PopoverProps {
  /** The element that opens it on click: a Button, an IconButton… */
  trigger: ReactElement;
  /** Labels the popover (it is a non-modal dialog). */
  title?: string;
  /** Logical sides: start / end follow the reading direction. Default bottom. */
  side?: "top" | "bottom" | "start" | "end";
  align?: "start" | "center" | "end";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text, a few fields and PopoverActions. Lists of actions belong in a DropdownMenu. */
  children: ReactNode;
  className?: string;
}

const SIDE = { top: "top", bottom: "bottom", start: "inline-start", end: "inline-end" } as const;

/** The floating panel Popover and HoverCard share (menu tokens, popover radius and shadow). */
export const popoverSurfaceClass = cn(
  "grid w-(--popover-width) max-w-[calc(100vw-2rem)] nests gap-3 rounded-popover border border-menu-line bg-menu p-4 [--corner:var(--radius-popover)] [--inset:1rem]",
  "text-body-sm text-primary shadow-popover outline-none",
);

/**
 * A floating panel anchored to its trigger, for a little extra content or a small form (Base UI Popover).
 * Opens on click, grows from the trigger, and closes on outside click or Escape; focus moves in and returns.
 */
export function Popover({
  trigger,
  title,
  side = "bottom",
  align = "center",
  open,
  onOpenChange,
  children,
  className,
}: PopoverProps) {
  const container = useOverlayContainer();
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner
          side={SIDE[side]}
          align={align}
          sideOffset={8}
          collisionPadding={16}
          className="z-(--z-dropdown) outline-none"
        >
          <BasePopover.Popup className={cn(popoverSurfaceClass, popupMotion, className)}>
            {title && <BasePopover.Title className="text-label font-semibold">{title}</BasePopover.Title>}
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

/** Secondary text inside a Popover; announced as its description. */
export function PopoverText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <BasePopover.Description className={cn("text-body-sm text-secondary", className)}>
      {children}
    </BasePopover.Description>
  );
}

/** Buttons at inline-end. */
export function PopoverActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap justify-end gap-2", className)}>{children}</div>;
}

/** Closes the popover; pass the button as `render`, e.g. <PopoverClose render={<Button variant="ghost" />}>. */
export const PopoverClose = BasePopover.Close;
