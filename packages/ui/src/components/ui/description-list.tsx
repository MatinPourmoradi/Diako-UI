import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface DescriptionListItem {
  label: string;
  value: ReactNode;
  /** Machine value (ID, IP, email): keep it left-to-right in an RTL panel. */
  ltr?: boolean;
}

export interface DescriptionListProps {
  items: DescriptionListItem[];
  /** columns: label beside value (stacks under 640px); stack: label above value, for narrow Drawers. */
  layout?: "columns" | "stack";
  className?: string;
}

/**
 * Label–value pairs for the details of one record, as a real dl. Values may hold Badges, CopyButtons,
 * Links or an InlineEdit. To compare several records use a Table.
 */
export function DescriptionList({ items, layout = "columns", className }: DescriptionListProps) {
  const columns = layout === "columns";
  return (
    <dl
      className={cn(
        "m-0 grid flex-1 grid-cols-1 content-between text-body",
        columns && "sm:grid-cols-[minmax(120px,1fr)_minmax(0,2fr)]",
        className,
      )}
    >
      {items.map((item, index) => (
        <div key={item.label} className={cn("contents", index > 0 && "[&>*]:border-table-line")}>
          <dt
            className={cn(
              "text-muted",
              index > 0 && "border-t",
              columns ? "pt-3 sm:pb-3" : "pt-3 text-caption",
            )}
          >
            {item.label}
          </dt>
          <dd
            className={cn(
              "m-0 min-w-0 pb-3 break-words text-primary",
              columns ? "pt-0.5 sm:pt-3" : "pt-0.5",
              columns && index > 0 && "sm:border-t",
            )}
          >
            {item.ltr ? <span dir="ltr">{item.value}</span> : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
