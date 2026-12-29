import { createContext, use, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export type TableDensity = "compact" | "default" | "relaxed";
export type SortDirection = "asc" | "desc";

export interface TableProps {
  /** Row height: compact 44px, default 56px, relaxed 64px. */
  density?: TableDensity;
  /** Cap the height (CSS length, "28rem"): the table scrolls inside and the header stays pinned. */
  maxHeight?: string;
  /** Below 640px each row becomes a card of label–value lines instead of scrolling sideways. Give cells a label. */
  stackOnMobile?: boolean;
  /** Names the table (and its scroll area). Required unless a caption is given. */
  "aria-label"?: string;
  /** Visible caption above the table. */
  caption?: ReactNode;
  children: ReactNode;
  className?: string;
}

export interface TableRowProps {
  selected?: boolean;
  children: ReactNode;
  className?: string;
}

export interface TableHeaderCellProps {
  /** end for numbers. */
  align?: "start" | "end";
  /** Current sort of this column; undefined when the column is not sortable. */
  sort?: SortDirection | "none";
  /** Makes the header a sort button. */
  onSort?: () => void;
  /** CSS width ("12rem", "30%"). */
  width?: string;
  children?: ReactNode;
  className?: string;
}

export interface TableCellProps {
  /** end for numbers. */
  align?: "start" | "end";
  /** Secondary text colour. */
  muted?: boolean;
  /** Column name shown beside the value in the mobile card view. */
  label?: string;
  /** In the mobile card view: the row's title line, shown without a label. */
  primary?: boolean;
  colSpan?: number;
  children?: ReactNode;
  className?: string;
}

export interface TableToolbarProps {
  /** Big number with a label ("128 members"). */
  count?: { value: ReactNode; label: ReactNode };
  /** Usually a soft Input with a search icon. */
  search?: ReactNode;
  /** Filters, export, page size at inline-end. */
  actions?: ReactNode;
  className?: string;
}

const TableContext = createContext<{ stack: boolean }>({ stack: false });

const ROW: Record<TableDensity, string> = { compact: "44px", default: "var(--row-height)", relaxed: "64px" };

/**
 * A borderless data table: muted headers, hairline row dividers, hover and selected rows drawn as rounded
 * bands. Real table markup in a focusable scroll area. For columns + rows with sorting and selection built in,
 * use DataTable.
 */
export function Table({
  density = "default",
  maxHeight,
  stackOnMobile = false,
  "aria-label": ariaLabel,
  caption,
  children,
  className,
}: TableProps) {
  return (
    <TableContext value={{ stack: stackOnMobile }}>
      <div
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        style={maxHeight ? { maxHeight } : undefined}
        className={cn(
          // isolate: the pinned header's layer stays inside the table, under a sticky Topbar.
          "relative isolate min-w-0 overflow-x-auto rounded-item outline-none focus-visible:shadow-focus",
          maxHeight && "overflow-y-auto",
          className,
        )}
      >
        <table
          aria-label={caption ? undefined : ariaLabel}
          style={{ "--_row": ROW[density] } as CSSProperties}
          className={cn(
            "w-full border-separate border-spacing-0",
            density === "compact" ? "text-[13px]" : "text-body-sm",
            maxHeight && "[&_th]:sticky [&_th]:top-0 [&_th]:z-(--z-sticky) [&_th]:bg-surface",
            stackOnMobile && "max-sm:block max-sm:[&_tbody]:grid max-sm:[&_tbody]:gap-2",
          )}
        >
          {caption && <caption className="pb-3 text-start text-label text-primary">{caption}</caption>}
          {children}
        </table>
      </div>
    </TableContext>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  const { stack } = use(TableContext);
  return <thead className={cn(stack && "max-sm:sr-only")}>{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

/** A row. selected sets aria-selected and the selected band. Rows never animate. */
export function TableRow({ selected = false, children, className }: TableRowProps) {
  const { stack } = use(TableContext);
  return (
    <tr
      aria-selected={selected || undefined}
      className={cn(
        "group/row",
        stack &&
          "max-sm:grid max-sm:gap-1 max-sm:rounded-card max-sm:border max-sm:border-table-line max-sm:p-3 max-sm:aria-selected:border-selected",
        className,
      )}
    >
      {children}
    </tr>
  );
}

const SortIcon = ({ sort }: { sort: SortDirection | "none" }) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("size-3.5 shrink-0", sort === "none" && "opacity-40 group-hover/sort:opacity-100")}
  >
    {sort !== "desc" && <path d="M8 10l4-4 4 4" />}
    {sort !== "asc" && <path d="M8 14l4 4 4-4" />}
  </svg>
);

const ARIA_SORT = { asc: "ascending", desc: "descending", none: "none" } as const;

/** A column header (th scope="col"). With onSort it holds a sort button and sets aria-sort. */
export function TableHeaderCell({
  align = "start",
  sort,
  onSort,
  width,
  children,
  className,
}: TableHeaderCellProps) {
  return (
    <th
      scope="col"
      aria-sort={sort ? ARIA_SORT[sort] : undefined}
      style={width ? { width } : undefined}
      className={cn(
        "h-11 px-(--pad-cell-x) text-table-header whitespace-nowrap text-table-header-ink first:ps-4 last:pe-4",
        align === "end" ? "text-end" : "text-start",
        className,
      )}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "group/sort inline-flex cursor-pointer items-center gap-1.5 rounded-check outline-none hover:text-primary focus-visible:shadow-focus",
            sort && sort !== "none" && "text-primary",
            align === "end" && "flex-row-reverse",
          )}
        >
          {children}
          <SortIcon sort={sort ?? "none"} />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

/** A data cell. Machine values (IDs, codes) belong in a dir="ltr" mono span inside. */
export function TableCell({
  align = "start",
  muted = false,
  label,
  primary = false,
  colSpan,
  children,
  className,
}: TableCellProps) {
  const { stack } = use(TableContext);
  return (
    <td
      colSpan={colSpan}
      data-label={stack && !primary ? label : undefined}
      className={cn(
        "h-(--_row) border-t border-table-line px-(--pad-cell-x) whitespace-nowrap first:ps-4 last:pe-4",
        "transition-colors duration-(--duration-fast)",
        "first:rounded-s-item last:rounded-e-item",
        "group-hover/row:border-t-transparent group-hover/row:bg-table-row-hover",
        // Muted text is too pale on the hover colour.
        "group-hover/row:[--text-muted:var(--text-secondary)]",
        "group-aria-selected/row:border-t-transparent group-aria-selected/row:bg-table-row-selected",
        "[tr:hover+tr>&]:border-t-transparent [tr[aria-selected=true]+tr>&]:border-t-transparent",
        "[tbody>tr:first-child>&]:border-t-transparent",
        align === "end" ? "text-end tabular-nums" : "text-start",
        muted ? "text-secondary" : "text-primary",
        stack && [
          "max-sm:flex max-sm:h-auto max-sm:items-center max-sm:justify-between max-sm:gap-4 max-sm:border-0 max-sm:p-0",
          "max-sm:whitespace-normal max-sm:group-hover/row:bg-transparent max-sm:group-aria-selected/row:bg-transparent",
          "max-sm:before:shrink-0 max-sm:before:text-caption max-sm:before:text-muted max-sm:before:content-[attr(data-label)]",
          primary && "max-sm:order-first max-sm:pb-1 max-sm:font-medium",
        ],
        className,
      )}
    >
      {children}
    </td>
  );
}

/** The bar above a table: count, search, then filters and export at inline-end. Wraps on narrow screens. */
export function TableToolbar({ count, search, actions, className }: TableToolbarProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {count && (
        <span className="inline-flex h-(--control-md) items-baseline gap-2 rounded-control bg-disc px-4 text-[13px] text-muted">
          <b className="text-[20px] leading-10 font-medium text-primary tabular-nums">{count.value}</b>
          {count.label}
        </span>
      )}
      {search && <div className="min-w-48 flex-1 sm:max-w-xs">{search}</div>}
      {actions && <div className="ms-auto flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
