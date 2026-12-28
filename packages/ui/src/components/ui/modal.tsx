import { Dialog } from "@base-ui/react/dialog";
import { useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { OverlayHeader, backdropClass, footerClass, surfaceClass } from "./overlay.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    closeLabel: "Close",
  },
  fa: {
    closeLabel: "بستن",
  },
};

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  /** sm 400 · md 480 (modal-width) · lg 640 · xl 800 · 2xl 1024 · full: the whole viewport less a 24px margin. */
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  /**
   * inside (default): the dialog fits the viewport and its body scrolls between a fixed header and footer.
   * outside: the dialog grows with its content and the page behind it scrolls instead.
   */
  scrollBehavior?: "inside" | "outside";
  /** Actions at inline-end; the confirming action last. */
  footer?: ReactNode;
  children?: ReactNode;
  /** The close button's name. Default "Close". */
  closeLabel?: string;
  /** Where the dialog sits: center (default), top, or bottom (thumb reach on phones). */
  placement?: "center" | "top" | "bottom";
  /** The layer behind: opaque (default), blur, or transparent. */
  backdrop?: "opaque" | "blur" | "transparent";
  /** false: a click outside does not close it (Escape and Close still do), for forms with unsaved input. */
  dismissable?: boolean;
  /** Hide the × in the header; then the footer must offer a way out. */
  hideClose?: boolean;
}

const PLACEMENT = { center: "my-auto", top: "mb-auto", bottom: "mt-auto" } as const;
const BACKDROP = {
  opaque: "",
  blur: "bg-overlay/40 backdrop-blur-sm",
  transparent: "bg-transparent",
} as const;

const FOCUSABLE =
  'input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

const WIDTH = {
  sm: "max-w-100",
  md: "max-w-(--modal-width)",
  lg: "max-w-160",
  xl: "max-w-200",
  "2xl": "max-w-256",
  full: "h-full max-w-none",
} as const;

/**
 * A blocking dialog for short forms and choices (Base UI Dialog): labelled by its title, focus trapped,
 * Escape and the scrim close it, focus returns to the trigger.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  size = "md",
  scrollBehavior = "inside",
  footer,
  children,
  closeLabel,
  placement = "center",
  backdrop = "opaque",
  dismissable = true,
  hideClose = false,
}: ModalProps) {
  const texts = useText(TEXT);
  closeLabel ??= texts.closeLabel;
  const container = useOverlayContainer();
  // A full-screen dialog has no page around it to scroll.
  const inside = scrollBehavior === "inside" || size === "full";
  const popupRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  // First focusable in the body, then the footer, else the dialog itself: never the Close button.
  const initialFocus = () =>
    bodyRef.current?.querySelector<HTMLElement>(FOCUSABLE) ??
    footerRef.current?.querySelector<HTMLElement>(FOCUSABLE) ??
    popupRef.current;
  return (
    <Dialog.Root
      modal={!container}
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      disablePointerDismissal={!dismissable}
    >
      <Dialog.Portal container={container}>
        <Dialog.Backdrop className={cn(backdropClass, BACKDROP[backdrop])} />
        {/* Auto margins centre the dialog while it fits and fall back to 0 once it overflows, so its top
            is never cut off when the viewport scrolls. */}
        <Dialog.Viewport
          className={cn(
            "fixed inset-0 z-(--z-modal) flex justify-center p-(--space-6)",
            inside ? "overflow-hidden" : "overflow-y-auto overscroll-contain",
          )}
        >
          <Dialog.Popup
            ref={popupRef}
            initialFocus={initialFocus}
            className={cn(
              surfaceClass,
              WIDTH[size],
              PLACEMENT[placement],
              "w-full shrink-0",
              inside && "max-h-full",
              "origin-center transition-[opacity,scale] duration-(--duration-slow) ease-enter",
              "data-starting-style:scale-96 data-starting-style:opacity-0",
              "data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-(--duration-base) data-ending-style:ease-exit",
            )}
          >
            <OverlayHeader
              parts={{ Title: Dialog.Title, Description: Dialog.Description, Close: Dialog.Close }}
              title={title}
              description={description}
              closeLabel={closeLabel}
              hideClose={hideClose}
              className="px-6 pt-6"
            />
            <div
              ref={bodyRef}
              className={cn(
                "grid content-start gap-4 px-6 py-5 text-body",
                inside && "min-h-0 flex-1 overflow-y-auto",
              )}
            >
              {children}
            </div>
            {footer && (
              <div ref={footerRef} className={cn(footerClass, "px-6 pb-6")}>
                {footer}
              </div>
            )}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
