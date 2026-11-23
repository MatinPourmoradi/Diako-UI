import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface EmptyStateProps {
  /** Decorative; shown in a double ring. */
  icon?: ReactNode;
  /** Say what will appear here ("No sessions yet"), never blame the user. */
  title: string;
  /** How to add it, or why it is empty. */
  description?: ReactNode;
  /** One primary action (first use), clear filters (no results) or retry (error). */
  actions?: ReactNode;
  /** Heading level of the title in the page outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** A centred message for a view with nothing to show, with a next step. Rises in gently when it appears. */
export function EmptyState({
  icon,
  title,
  description,
  actions,
  headingLevel = 3,
  className,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div
      className={cn("flex animate-rise-in-md flex-col items-center gap-3 px-6 py-16 text-center", className)}
    >
      {icon && (
        <span
          aria-hidden
          className="mb-2 grid size-18 place-items-center rounded-full border border-ring-line p-2"
        >
          <span className="grid size-full place-items-center rounded-full bg-disc text-secondary [&_svg]:size-(--icon-lg) [&_svg]:stroke-[1.5]">
            {icon}
          </span>
        </span>
      )}
      <Heading className="text-h3 text-primary">{title}</Heading>
      {description && <p className="max-w-[44ch] text-body text-secondary">{description}</p>}
      {actions && <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
