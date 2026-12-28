import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    ariaLabel: "Progress",
    done: "completed",
    error: "has an error",
  },
  fa: {
    ariaLabel: "مراحل",
    done: "انجام‌شده",
    error: "خطا دارد",
  },
};

export type StepStatus = "upcoming" | "current" | "done" | "error";

export interface StepperStep {
  id: string;
  title: string;
  description?: ReactNode;
  /** Default: done before the current step, upcoming after it. */
  status?: StepStatus;
}

export interface StepperProps {
  /** 3–6 steps. */
  steps: StepperStep[];
  /** The current step's id; sets the statuses you don't set yourself. */
  current?: string;
  orientation?: "horizontal" | "vertical";
  /** Done steps become buttons back to that step. */
  onStepClick?: (id: string) => void;
  /** Read out after a step's title. Defaults "completed" / "has an error". */
  statusLabels?: { done?: string; error?: string };
  "aria-label"?: string;
  className?: string;
}

const CheckIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.25}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3.5"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const ErrorIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.25}
    strokeLinecap="round"
    className="size-3.5"
  >
    <path d="M12 7v6M12 17h.01" />
  </svg>
);

/**
 * Progress through a fixed sequence of 3–6 steps, as an ordered list. Done steps show a check and fill the
 * connector after them (scaled from inline-start); with onStepClick they are buttons back. Numerals follow the
 * locale. Horizontal above a form, vertical beside it.
 */
export function Stepper({
  steps,
  current,
  orientation = "horizontal",
  onStepClick,
  statusLabels,
  "aria-label": ariaLabel,
  className,
}: StepperProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  const statusText: Partial<Record<StepStatus, string>> = {
    done: texts.done,
    error: texts.error,
    ...statusLabels,
  };
  const locale = useLocale();
  const currentIndex = steps.findIndex((step) => step.id === current);
  const vertical = orientation === "vertical";

  return (
    <ol
      aria-label={ariaLabel}
      className={cn("m-0 flex list-none p-0", vertical ? "flex-col" : "items-start gap-3", className)}
    >
      {steps.map((step, index) => {
        const status: StepStatus =
          step.status ??
          (currentIndex === -1
            ? "upcoming"
            : index < currentIndex
              ? "done"
              : index === currentIndex
                ? "current"
                : "upcoming");
        const isCurrent = status === "current" || step.id === current;
        const filled = status === "done" || isCurrent;
        const clickable = status === "done" && onStepClick;
        const last = index === steps.length - 1;
        const dot = (
          <span
            aria-hidden
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full border text-[12px] font-semibold transition-colors duration-(--duration-base)",
              status === "error"
                ? "border-danger bg-danger text-on-danger"
                : filled
                  ? "border-selected bg-selected text-on-selected"
                  : "border-(--border-strong) bg-raised text-secondary",
            )}
          >
            {status === "done" ? (
              <CheckIcon />
            ) : status === "error" ? (
              <ErrorIcon />
            ) : (
              formatNumber(index + 1, locale)
            )}
          </span>
        );
        const line = (
          <span
            aria-hidden
            className={cn(
              "relative overflow-hidden rounded-full bg-subtle",
              vertical ? "absolute start-[13px] top-8 bottom-1 w-0.5" : "h-0.5 flex-1",
              last && "invisible",
            )}
          >
            <span
              className={cn(
                "absolute inset-0 rounded-[inherit] bg-selected transition-[scale] duration-(--duration-slow) ease-expo motion-reduce:transition-none",
                vertical ? "origin-top" : "origin-left rtl:origin-right",
                status === "done" ? "scale-100" : vertical ? "scale-y-0" : "scale-x-0",
              )}
            />
          </span>
        );
        const title = (
          <span
            className={cn(
              "text-body-sm font-medium",
              filled ? "text-primary" : "text-secondary",
              status === "error" && "text-danger-ink",
            )}
          >
            {step.title}
            {statusText[status] && <span className="sr-only"> ({statusText[status]})</span>}
          </span>
        );

        return (
          <li
            key={step.id}
            aria-current={isCurrent ? "step" : undefined}
            data-status={status}
            className={cn(
              "grid min-w-0 text-[13px] leading-5 text-muted",
              vertical ? "relative grid-cols-[28px_1fr] gap-x-3 pb-5 last:pb-0" : "flex-1 gap-2",
            )}
          >
            {vertical ? (
              <>
                {dot}
                {line}
                <div className="col-start-2 row-start-1 grid min-h-7 content-center gap-0.5">
                  {clickable ? (
                    <button
                      type="button"
                      onClick={() => onStepClick(step.id)}
                      className="cursor-pointer rounded-check text-start outline-none hover:underline focus-visible:shadow-focus"
                    >
                      {title}
                    </button>
                  ) : (
                    title
                  )}
                  {step.description && isCurrent && <span>{step.description}</span>}
                </div>
              </>
            ) : (
              <>
                <span className="flex items-center gap-3">
                  {clickable ? (
                    <button
                      type="button"
                      aria-label={`${step.title} (${statusText.done})`}
                      onClick={() => onStepClick(step.id)}
                      className="cursor-pointer rounded-full outline-none focus-visible:shadow-focus"
                    >
                      {dot}
                    </button>
                  ) : (
                    dot
                  )}
                  {line}
                </span>
                <span
                  aria-hidden={clickable ? true : undefined}
                  className={cn("grid gap-0.5", !isCurrent && "max-sm:sr-only")}
                >
                  {title}
                  {step.description && isCurrent && <span>{step.description}</span>}
                </span>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}
