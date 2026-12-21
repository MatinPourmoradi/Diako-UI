import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";
import { Badge } from "../ui/badge.tsx";

export interface SectionHeaderProps {
  /** An <h2>, in document order under the PageHeader. */
  title: string;
  description?: ReactNode;
  /** A count beside the title, e.g. the rows in the table below. */
  count?: number;
  /** At most two; the rest go into a DropdownMenu. They wrap below the title on narrow widths. */
  actions?: ReactNode;
  className?: string;
}

/** The title row of a page section or card group: heading, one-line description, actions. */
export function SectionHeader({ title, description, count, actions, className }: SectionHeaderProps) {
  const locale = useLocale();
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-2">
          <h2 className="text-h3 text-primary rtl:text-fa-h3">{title}</h2>
          {count !== undefined && (
            <Badge size="sm" tone="neutral">
              {formatNumber(count, locale)}
            </Badge>
          )}
        </div>
        {description && <p className="text-body-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-(--gap-inline)">{actions}</div>}
    </div>
  );
}
