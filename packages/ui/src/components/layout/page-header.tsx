import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface PageHeaderProps {
  /** The page's only <h1>. */
  title: string;
  description?: ReactNode;
  /** A Breadcrumb above the title. */
  breadcrumb?: ReactNode;
  /** Buttons at inline-end; at most one primary. They wrap below the title on narrow screens. */
  actions?: ReactNode;
  /** Drop the quiet tile (no ground, radius or padding), e.g. when Tabs or a profile header follow directly. */
  plain?: boolean;
  className?: string;
}

/** Title, one-line description and page actions: the first block of every page. */
export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  plain = false,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-4",
        !plain && "nests nests-tile rounded-tile bg-tile-quiet p-(--pad-tile) sm:p-6",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        {breadcrumb}
        <h1 className="text-h1 text-primary rtl:text-fa-h1">{title}</h1>
        {description && <p className="max-w-prose text-body-lg text-secondary">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-(--gap-inline)">{actions}</div>}
    </header>
  );
}
