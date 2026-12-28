import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button } from "./button.tsx";
import { backdropClass } from "./overlay.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    cancelLabel: "Cancel",
  },
  fa: {
    cancelLabel: "انصراف",
  },
};

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Heights it can rest at, e.g. ["half", "full"]; it opens at the first. Default: fits its content. */
  detents?: ("half" | "full")[];
  /** BottomSheetItems, a short form or a confirmation. */
  children: ReactNode;
  /** The always-visible Cancel button's label. Default "Cancel". */
  cancelLabel?: string;
}

const SNAP = { half: 0.5, full: 1 } as const;

/**
 * A panel that rises from the bottom edge on small screens, replacing menus, popovers and small dialogs
 * (Base UI Drawer: modal, focus trap, Escape, swipe down to dismiss). Desktop uses DropdownMenu, Popover or Modal.
 */
export function BottomSheet({ open, onOpenChange, title, detents, children, cancelLabel }: BottomSheetProps) {
  const texts = useText(TEXT);
  cancelLabel ??= texts.cancelLabel;
  const container = useOverlayContainer();
  const snapPoints = detents?.map((detent) => SNAP[detent]);

  return (
    <BaseDrawer.Root
      modal={!container}
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      swipeDirection="down"
      snapPoints={snapPoints}
    >
      <BaseDrawer.Portal container={container}>
        <BaseDrawer.Backdrop className={backdropClass} />
        <BaseDrawer.Viewport className="pointer-events-none fixed inset-0 z-(--z-modal) flex flex-col items-center justify-end">
          <BaseDrawer.Popup
            className={cn(
              "pointer-events-auto flex w-full max-w-(--sheet-max) flex-col gap-4 rounded-t-overlay bg-overlay-surface",
              "px-(--pad-overlay) pt-3 pb-[calc(var(--pad-overlay)+env(safe-area-inset-bottom))] text-primary shadow-overlay outline-none",
              snapPoints ? "h-[calc(100dvh-var(--space-6))]" : "max-h-[85dvh]",
              "translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]",
              "transition-[translate] duration-(--duration-slow) ease-enter",
              "data-starting-style:translate-y-full data-ending-style:translate-y-full",
              "data-ending-style:duration-(--duration-base) data-ending-style:ease-exit data-swiping:transition-none",
            )}
          >
            <span aria-hidden className="h-1 w-9 shrink-0 self-center rounded-full bg-strong" />
            <BaseDrawer.Title className="text-h3 text-primary">{title}</BaseDrawer.Title>
            <BaseDrawer.Content className="grid min-h-0 flex-1 content-start gap-1 overflow-y-auto text-body">
              {children}
            </BaseDrawer.Content>
            <BaseDrawer.Close render={<Button variant="soft" size="lg" className="w-full" />}>
              {cancelLabel}
            </BaseDrawer.Close>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}

export interface BottomSheetItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  /** danger for a destructive action; keep it last. */
  tone?: "neutral" | "danger";
  children: ReactNode;
}

/** One action row at touch-min height. Close the sheet in its onClick. */
export function BottomSheetItem({
  icon,
  tone = "neutral",
  className,
  children,
  ...props
}: BottomSheetItemProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex min-h-(--touch-min) w-full items-center gap-3 rounded-control px-3 text-start text-body outline-none",
        "hover:bg-hover focus-visible:shadow-focus disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0",
        tone === "danger" ? "text-danger" : "text-primary",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
