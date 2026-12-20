import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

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
export function Tooltip({
  content,
  shortcut,
  side = "top",
  delay = 400,
  closeDelay = 0,
  children,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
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
    <BaseTooltip.Root open={open} onOpenChange={onOpenChange}>
      <BaseTooltip.Trigger delay={0} closeDelay={closeDelay} render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={SIDE[side]} sideOffset={8} className="z-(--z-tooltip)">
          <BaseTooltip.Popup
            className={cn(
              "flex max-w-64 items-center gap-2 rounded-tooltip bg-tooltip px-2.5 py-1.5 text-label-sm text-on-tooltip",
              popupMotion,
            )}
          >
            {content}
            {shortcut && (
              <kbd dir="ltr" className="font-mono text-kbd opacity-72 [unicode-bidi:isolate]">
                {shortcut}
              </kbd>
            )}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
