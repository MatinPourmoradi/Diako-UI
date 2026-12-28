import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { motionTokens, prefersReducedMotion } from "../../lib/motion.ts";
import { Button } from "./button.tsx";
import { IconButton } from "./icon-button.tsx";
import { ProgressRing } from "./progress-ring.tsx";
import { CloseIcon } from "./status-icons.tsx";

const TEXT = {
  en: {
    dismissLabel: "Dismiss",
    completedLabel: "completed",
    count: (done: string, total: string) => `${done} of ${total}`,
  },
  fa: {
    dismissLabel: "بستن",
    completedLabel: "انجام‌شده",
    count: (done: string, total: string) => `${done} از ${total}`,
  },
};

export interface OnboardingStep {
  id: string;
  title: string;
  description?: string;
  done: boolean;
  /** Shown on the current step only: the one clear next action. */
  action?: { label: string; onClick: () => void };
}

export interface OnboardingChecklistProps {
  title: string;
  /** 3–6 steps, in order. The first step not done is the current one. */
  steps: OnboardingStep[];
  /** Shows a close button. Hide the card here (and remember it). */
  onDismiss?: () => void;
  dismissLabel?: string;
  /** Fires once every step is done, after the card fades out: confirm with a Toast here. */
  onComplete?: () => void;
  /** Read after a done step's title by screen readers. Default "completed". */
  completedLabel?: string;
  /** The count in the header. Default "2 of 5". */
  countLabel?: (done: number, total: number) => string;
  className?: string;
}

/**
 * A card of setup steps with progress and one clear next action, for a new workspace's first days. The
 * current step sits on a sunken row with its Button; completing a step pops its check. When every step is
 * done the card fades out and onComplete fires. It never blocks the panel behind it.
 */
export function OnboardingChecklist({
  title,
  steps,
  onDismiss,
  dismissLabel,
  onComplete,
  completedLabel,
  countLabel,
  className,
}: OnboardingChecklistProps) {
  const texts = useText(TEXT);
  dismissLabel ??= texts.dismissLabel;
  completedLabel ??= texts.completedLabel;
  const locale = useLocale();
  const done = steps.filter((s) => s.done).length;
  const total = steps.length;
  const complete = total > 0 && done === total;
  const current = steps.find((s) => !s.done)?.id;
  const count = countLabel
    ? countLabel(done, total)
    : texts.count(formatNumber(done, locale), formatNumber(total, locale));

  // Steps that were already done at first render don't pop; only ones completed while watching.
  const [initiallyDone] = useState(() => new Set(steps.filter((s) => s.done).map((s) => s.id)));
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(complete);
  const completeRef = useRef(onComplete);
  useEffect(() => {
    completeRef.current = onComplete;
  });

  useEffect(() => {
    if (!complete || gone) return;
    // Let the last check pop, then fade the card out.
    const pause = prefersReducedMotion() ? 0 : 700;
    const fade = prefersReducedMotion() ? 0 : motionTokens().duration.base;
    const toLeave = window.setTimeout(() => setLeaving(true), pause);
    const toGo = window.setTimeout(() => {
      setGone(true);
      completeRef.current?.();
    }, pause + fade);
    return () => {
      window.clearTimeout(toLeave);
      window.clearTimeout(toGo);
    };
  }, [complete, gone]);

  if (gone) return null;

  return (
    <section
      aria-label={title}
      className={cn(
        "grid gap-4 nests rounded-card border border-subtle bg-surface p-5 [--corner:var(--radius-card)] [--inset:1.25rem] transition-opacity duration-(--duration-base) ease-standard",
        leaving && "opacity-0",
        className,
      )}
    >
      <header className="flex items-center gap-3">
        <ProgressRing size="sm" value={total ? (done / total) * 100 : 0} aria-label={count} label={null} />
        <div className="grid min-w-0 flex-1">
          <h2 className="m-0 truncate text-label-lg text-primary">{title}</h2>
          <span className="text-caption text-muted">{count}</span>
        </div>
        {onDismiss && (
          <IconButton
            variant="ghost"
            size="sm"
            icon={<CloseIcon />}
            aria-label={dismissLabel}
            onClick={onDismiss}
          />
        )}
      </header>
      <ul className="m-0 grid list-none gap-1 p-0">
        {steps.map((step) => {
          const isCurrent = step.id === current;
          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className={cn("flex items-start gap-3 rounded-box px-3 py-2.5", isCurrent && "bg-sunken")}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                  step.done ? "bg-success text-on-success" : "border-[1.5px] border-strong",
                  step.done && !initiallyDone.has(step.id) && "animate-check-pop",
                )}
              >
                {step.done && (
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="size-3"
                  >
                    <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <div className="grid min-w-0 flex-1 gap-0.5">
                <span className={cn("text-label", step.done ? "text-muted line-through" : "text-primary")}>
                  {step.title}
                  {step.done && <span className="sr-only">, {completedLabel}</span>}
                </span>
                {step.description && !step.done && (
                  <span className="text-body-sm text-secondary">{step.description}</span>
                )}
              </div>
              {isCurrent && step.action && (
                <Button size="sm" variant="primary" className="shrink-0" onClick={step.action.onClick}>
                  {step.action.label}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
