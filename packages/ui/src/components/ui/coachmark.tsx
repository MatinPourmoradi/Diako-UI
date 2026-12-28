import { Popover as BasePopover } from "@base-ui/react/popover";
import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { cn } from "../../lib/cn.ts";
import { popoverSurfaceClass } from "./popover.tsx";
import { popupMotion } from "./select.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";
import { formatNumber } from "../../lib/format.ts";

const TEXT = {
  en: {
    skipLabel: "Skip",
    progressLabel: (current: number, count: number) => `Step ${current} of ${count}`,
    nextLabel: "Next",
    doneLabel: "Done",
    gotIt: "Got it",
  },
  fa: {
    skipLabel: "رد کردن",
    progressLabel: (current: number, count: number) =>
      `گام ${formatNumber(current, "fa")} از ${formatNumber(count, "fa")}`,
    nextLabel: "بعدی",
    doneLabel: "پایان",
    gotIt: "متوجه شدم",
  },
};

export interface CoachmarkProps {
  /** The feature it points at; it gets a focus ring and is scrolled into view. */
  target: RefObject<HTMLElement | null>;
  title: string;
  description: ReactNode;
  /** Tour progress; without it this is a single tip with one "Got it" button. */
  step?: { index: number; count: number };
  /** Next (or Got it). */
  onNext?: () => void;
  /** Skip, and Escape. Omit to hide Skip. */
  onSkip?: () => void;
  /** Default "Next" in a tour, "Got it" for a single tip. */
  nextLabel?: string;
  /** Default "Skip". */
  skipLabel?: string;
  /** Announced progress. Default "Step 2 of 4". */
  progressLabel?: (current: number, count: number) => string;
  side?: "top" | "bottom" | "start" | "end";
  /** Default true; false hides it. */
  open?: boolean;
}

const SIDE = { top: "top", bottom: "bottom", start: "inline-start", end: "inline-end" } as const;

/** Rings the target (globals.css: [data-hl-coach-target]) and scrolls it into view while shown. */
function useTargetRing(target: RefObject<HTMLElement | null>, open: boolean) {
  const contained = useOverlayContainer() !== undefined;
  useEffect(() => {
    const element = target.current;
    if (!open || !element) return;
    element.setAttribute("data-hl-coach-target", "");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Inside an OverlayContainer the page is not the tour's to move.
    if (!contained)
      element.scrollIntoView({ block: "center", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
    return () => element.removeAttribute("data-hl-coach-target");
  }, [target, open, contained]);
}

/**
 * An ink popover pointing at a feature during a product tour, or a single "new" tip (non-modal dialog,
 * Base UI Popover anchored to `target`). Escape skips; clicking elsewhere does not close it.
 */
export function Coachmark({
  target,
  title,
  description,
  step,
  onNext,
  onSkip,
  nextLabel,
  skipLabel,
  progressLabel,
  side = "bottom",
  open = true,
}: CoachmarkProps) {
  const texts = useText(TEXT);
  skipLabel ??= texts.skipLabel;
  progressLabel ??= texts.progressLabel;
  const container = useOverlayContainer();
  useTargetRing(target, open);
  const progress = step && progressLabel(step.index + 1, step.count);

  return (
    <BasePopover.Root
      open={open}
      onOpenChange={(next, details) => {
        if (!next && details.reason === "escape-key") onSkip?.();
      }}
    >
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner
          anchor={target}
          side={SIDE[side]}
          sideOffset={12}
          collisionPadding={16}
          className="z-(--z-dropdown) outline-none"
        >
          <BasePopover.Popup
            finalFocus={target}
            className={cn(popoverSurfaceClass, popupMotion, "border-inverse bg-inverse text-on-inverse")}
          >
            <BasePopover.Title className="text-label font-semibold">{title}</BasePopover.Title>
            <BasePopover.Description className="text-body-sm opacity-80">
              {progress && <span className="sr-only">{progress}. </span>}
              {description}
            </BasePopover.Description>
            <div className="flex items-center justify-between gap-3">
              {step ? (
                <span aria-hidden className="flex gap-1">
                  {Array.from({ length: step.count }, (_, index) => (
                    <i
                      key={index}
                      className={cn(
                        "h-1.5 rounded-full bg-current transition-[width,opacity] duration-(--duration-base)",
                        index === step.index ? "w-4" : "w-1.5 opacity-35",
                      )}
                    />
                  ))}
                </span>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-1">
                {step && onSkip && (
                  <button
                    type="button"
                    onClick={onSkip}
                    className={cn(buttonClass, "opacity-80 hover:opacity-100")}
                  >
                    {skipLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onNext}
                  className={cn(buttonClass, "bg-surface text-primary hover:bg-hover")}
                >
                  {nextLabel ?? (step ? texts.nextLabel : texts.gotIt)}
                  {step && (
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-(--icon-sm) rtl:-scale-x-100"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

const buttonClass = cn(
  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-label-sm outline-none",
  "transition-[background-color,opacity] duration-(--duration-fast) focus-visible:shadow-focus",
);

export interface TourStep {
  id: string;
  target: RefObject<HTMLElement | null>;
  title: string;
  description: ReactNode;
}

export interface TourProps {
  /** 3–5 steps. */
  steps: TourStep[];
  /** Start it from a button or on first run only; never on every visit. */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Default "Next". */
  nextLabel?: string;
  /** The last step's button. Default "Done". */
  doneLabel?: string;
  /** Default "Skip". */
  skipLabel?: string;
  progressLabel?: (current: number, count: number) => string;
}

/** A first-run tour: one Coachmark per step, with dots, Skip and Next. Escape or Skip ends it. */
export function Tour({
  steps,
  open,
  onOpenChange,
  index: controlledIndex,
  onIndexChange,
  nextLabel,
  doneLabel,
  skipLabel,
  progressLabel,
}: TourProps) {
  const texts = useText(TEXT);
  nextLabel ??= texts.nextLabel;
  doneLabel ??= texts.doneLabel;
  const [ownIndex, setOwnIndex] = useState(0);
  const index = controlledIndex ?? ownIndex;
  const setIndex = (next: number) => {
    setOwnIndex(next);
    onIndexChange?.(next);
  };
  // Restart from the first step each time it opens.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && controlledIndex === undefined) setOwnIndex(0);
  }

  const current = steps[index];
  if (!current) return null;
  const last = index === steps.length - 1;

  return (
    <Coachmark
      key={current.id}
      open={open}
      target={current.target}
      title={current.title}
      description={current.description}
      step={{ index, count: steps.length }}
      nextLabel={last ? doneLabel : nextLabel}
      skipLabel={skipLabel}
      progressLabel={progressLabel}
      onNext={() => (last ? onOpenChange(false) : setIndex(index + 1))}
      onSkip={() => onOpenChange(false)}
    />
  );
}
