import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface ChoiceCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "title" | "type"> {
  /** radio (single choice, give every card the same name) or checkbox (multi). */
  type?: "radio" | "checkbox";
  title: string;
  description?: ReactNode;
  /** A trailing value at inline-end: a price, "Free", a Badge. Never interactive. */
  end?: ReactNode;
}

/**
 * A large radio or checkbox option drawn as a card: the whole card is the label of a native input, so
 * clicks, arrow keys (radio) and forms work as usual. Group cards in ChoiceCardGroup (fieldset + legend).
 */
export function ChoiceCard({
  type = "radio",
  title,
  description,
  end,
  className,
  ...input
}: ChoiceCardProps) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer items-start gap-3 nests rounded-card border border-default bg-card p-(--pad-card-compact) [--corner:var(--radius-card)] [--inset:var(--pad-card-compact)]",
        "transition-[border-color,box-shadow] duration-(--duration-fast) hover:border-strong",
        "has-checked:border-selected has-checked:shadow-[inset_0_0_0_1px_var(--selected-bg)]",
        "has-focus-visible:shadow-focus has-checked:has-focus-visible:shadow-focus",
        "has-disabled:cursor-not-allowed has-disabled:opacity-(--opacity-disabled) has-disabled:hover:border-default",
        className,
      )}
    >
      <input {...input} type={type} className="peer absolute inset-0 m-0 cursor-[inherit] opacity-0" />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 inline-grid size-(--check-size) shrink-0 place-items-center border border-field-line bg-field text-transparent",
          "transition-[background-color,border-color,color] duration-(--duration-fast)",
          "peer-checked:border-selected peer-checked:bg-selected peer-checked:text-on-selected",
          type === "radio" ? "rounded-full" : "rounded-check",
        )}
      >
        {type === "radio" ? (
          <i className="size-2 rounded-full bg-current" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
          >
            <path d="M5 12.5 10 17.5 19 7" />
          </svg>
        )}
      </span>
      <span className="grid min-w-0 flex-1 gap-1 text-body-sm">
        <span className="font-semibold text-primary">{title}</span>
        {description && <span className="text-secondary">{description}</span>}
      </span>
      {end && (
        <span className="shrink-0 text-body-sm font-semibold whitespace-nowrap text-primary">{end}</span>
      )}
    </label>
  );
}

export interface ChoiceCardGroupProps {
  /** The question; rendered as the fieldset's legend. */
  legend: ReactNode;
  /** Hide the legend visually when a heading above already says it (it stays for screen readers). */
  hideLegend?: boolean;
  /** stack (default) or grid: two columns from md, three with columns={3}. */
  layout?: "stack" | "grid";
  columns?: 2 | 3;
  children: ReactNode;
  className?: string;
}

/** A fieldset for 2–4 ChoiceCards, stacked or in a responsive grid. */
export function ChoiceCardGroup({
  legend,
  hideLegend = false,
  layout = "stack",
  columns = 2,
  children,
  className,
}: ChoiceCardGroupProps) {
  return (
    <fieldset className={cn("m-0 min-w-0 border-0 p-0", className)}>
      <legend className={cn("mb-3 p-0 text-label font-semibold text-primary", hideLegend && "sr-only")}>
        {legend}
      </legend>
      <div
        className={cn(
          "grid gap-3",
          layout === "grid" && (columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"),
        )}
      >
        {children}
      </div>
    </fieldset>
  );
}
