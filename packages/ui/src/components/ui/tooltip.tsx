import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

export interface TooltipProps {
  content: ReactNode;
  /** A keyboard hint shown beside the text, e.g. "⌘K". */
  shortcut?: string;
  /** Logical sides: start / end follow the reading direction. */
  side?: "top" | "bottom" | "start" | "end";
  /** ms between the pointer arriving and the tooltip opening: 0 is instant, 700+ feels calm. Default 400 (spec). Focus always opens it at once. */
  delay?: number;
  /** ms the tooltip stays after the pointer leaves. Default 0. */
  closeDelay?: number;
  /** Where along the side it lines up with the trigger. Default center. */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px. Default 8. */
  offset?: number;
  /** A small arrow pointing at the trigger. */
  arrow?: boolean;
  /** Default is the ink tooltip; tones for status hints. */
  tone?: "default" | "brand" | "success" | "warning" | "danger" | "info";
  /** Never opens (e.g. while the trigger explains itself). */
  disabled?: boolean;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The trigger: one focusable element (a Button, an IconButton…). */
  children: ReactElement;
}

const SIDE = { top: "top", bottom: "bottom", start: "inline-start", end: "inline-end" } as const;

/** Enters by fading and shifting travel-sm away from the trigger; exits by fading. */
const popupMotion = cn(
  "transition-[opacity,translate] duration-(--duration-fast) ease-enter",
  "data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:ease-exit",
  "data-[side=top]:data-starting-style:translate-y-(--travel-sm)",
  "data-[side=bottom]:data-starting-style:-translate-y-(--travel-sm)",
  "data-[side=left]:data-starting-style:translate-x-(--travel-sm)",
  "data-[side=right]:data-starting-style:-translate-x-(--travel-sm)",
  "data-[side=inline-start]:data-starting-style:translate-x-[calc(var(--travel-sm)*var(--hl-dir))]",
  "data-[side=inline-end]:data-starting-style:translate-x-[calc(var(--travel-sm)*var(--hl-dir)*-1)]",
);

/**
 * A small ink label that names a control on hover (after 400ms) or focus (at once); Escape closes it
 * (Base UI Tooltip). Never put interactive content inside, and never hide essential information in it.
 */
const TONE = {
  default: "bg-tooltip text-on-tooltip",
  brand: "bg-brand text-on-brand",
  success: "bg-success text-on-success",
  warning: "bg-warning text-on-warning",
  danger: "bg-danger text-on-danger",
  info: "bg-info text-on-info",
} as const;

export function Tooltip({
  content,
  shortcut,
  side = "top",
  delay = 400,
  closeDelay = 0,
  align = "center",
  offset = 8,
  arrow = false,
  tone = "default",
  disabled = false,
  open: openProp,
  onOpenChange: onOpenChangeProp,
  children,
}: TooltipProps) {
  const container = useOverlayContainer();
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = (next: boolean) => {
    setOpenState(next);
    onOpenChangeProp?.(next);
  };
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Base UI counts its delay from when the pointer stops moving, so a moving pointer kept pushing the
  // open back. It is asked to open at once instead, and the hover open is held here from arrival.
  const onOpenChange = (next: boolean, details: BaseTooltip.Root.ChangeEventDetails) => {
    clearTimeout(timer.current);
    if (next && details.reason === "trigger-hover" && delay > 0) {
      timer.current = setTimeout(() => setOpen(true), delay);
      return;
    }
    setOpen(next);
  };

  return (
    <BaseTooltip.Root open={open && !disabled} onOpenChange={onOpenChange} disabled={disabled}>
      <BaseTooltip.Trigger
        delay={0}
        closeDelay={closeDelay}
        // Pressed before it opened: the reader knows the control, so it stays closed.
        onPointerDown={() => clearTimeout(timer.current)}
        render={children}
      />
      <BaseTooltip.Portal container={container}>
        <BaseTooltip.Positioner
          side={SIDE[side]}
          align={align}
          sideOffset={offset}
          className="z-(--z-tooltip)"
        >
          <BaseTooltip.Popup
            className={cn(
              "flex max-w-64 items-center gap-2 rounded-tooltip px-2.5 py-1.5 text-label-sm",
              TONE[tone],
              popupMotion,
            )}
          >
            {arrow && (
              <BaseTooltip.Arrow className="size-2 rotate-45 bg-inherit data-[side=bottom]:-top-1 data-[side=inline-end]:-start-1 data-[side=inline-start]:-end-1 data-[side=top]:-bottom-1" />
            )}
            {content}
            {shortcut && (
              <kbd
                dir="ltr"
                // On a coloured tone, faded text is too pale to read.
                className={cn(
                  "font-mono text-kbd [unicode-bidi:isolate]",
                  tone === "default" && "opacity-72",
                )}
              >
                {shortcut}
              </kbd>
            )}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
