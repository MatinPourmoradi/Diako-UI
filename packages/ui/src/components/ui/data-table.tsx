import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { Checkbox } from "./checkbox.tsx";
import { EmptyState } from "./empty-state.tsx";
import { Pagination, type PaginationProps } from "./pagination.tsx";
import { Skeleton } from "./skeleton.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  type SortDirection,
  type TableDensity,
} from "./table.tsx";

const TEXT = {
  en: {
    rowLabel: (id: string) => `Select ${id}`,
    selectAllLabel: "Select all rows",
    rangeLabel: (from: string, to: string, total: string) => `Showing ${from}–${to} of ${total}`,
    empty: "No results",
  },
  fa: {
    rowLabel: (id: string) => `انتخاب ${id}`,
    selectAllLabel: "انتخاب همهٔ ردیف‌ها",
    rangeLabel: (from: string, to: string, total: string) => `نمایش ${from} تا ${to} از ${total}`,
    empty: "نتیجه‌ای پیدا نشد",
  },
};

export interface DataTableColumn<T> {
  id: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** Value to sort by; giving it makes the column sortable. */
  sortValue?: (row: T) => string | number | Date | null | undefined;
  align?: "start" | "end";
  muted?: boolean;
  width?: string;
  /** Label in the mobile card view. Default: header when it is a string. */
  mobileLabel?: string;
  /** The identifying column: the card title on mobile. */
  primary?: boolean;
}

export interface DataTableSort {
  column: string;
  direction: SortDirection;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  "aria-label": string;
  /** Controlled sort; null for unsorted. Pair with onSortChange. */
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Rows arrive already sorted (server-side): only report sort changes. */
  manualSort?: boolean;
  /** Adds a checkbox column with select-all. Pair with selected + onSelectedChange. */
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Accessible name of each row checkbox ("Select Sara Ahmadi"). */
  rowLabel?: (row: T) => string;
  selectAllLabel?: string;
  loading?: boolean;
  /** Skeleton rows while loading. Default 5. */
  loadingRows?: number;
  /** Shown in one full-width cell when there are no rows. Default: an EmptyState "No results". */
  empty?: ReactNode;
  density?: TableDensity;
  maxHeight?: string;
  /** Below 640px rows become cards instead of scrolling sideways. */
  stackOnMobile?: boolean;
  /** Rows per page; turns on Pagination under the table. Client-side unless totalRows is given. */
  pageSize?: number;
  /** Controlled page (1-based). Pair with onPageChange. */
  page?: number;
  onPageChange?: (page: number) => void;
  /** Server-side paging: the total row count; rows then holds only the current page. */
  totalRows?: number;
  /** "Showing 1–10 of 42". */
  rangeLabel?: (from: string, to: string, total: string) => string;
  /** Labels of the Pagination under the table. */
  paginationLabels?: Pick<
    PaginationProps,
    "aria-label" | "previousLabel" | "nextLabel" | "pageLabel" | "ofLabel"
  >;
  className?: string;
}

const NEXT: Record<SortDirection | "none", SortDirection | null> = { none: "asc", asc: "desc", desc: null };

/**
 * A table from columns and rows, with sorting (asc → desc → off), checkbox selection with select-all,
 * Skeleton rows while loading and an EmptyState when empty. No dependencies; for anything it doesn't
 * cover, build on the Table parts directly.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  "aria-label": ariaLabel,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  manualSort = false,
  selectable = false,
  selected = [],
  onSelectedChange,
  rowLabel,
  selectAllLabel,
  loading = false,
  loadingRows = 5,
  empty,
  density,
  maxHeight,
  stackOnMobile = false,
  pageSize,
  page: pageProp,
  onPageChange,
  totalRows,
  rangeLabel,
  paginationLabels,
  className,
}: DataTableProps<T>) {
  const texts = useText(TEXT);
  rowLabel ??= (row) => texts.rowLabel(getRowId(row));
  selectAllLabel ??= texts.selectAllLabel;
  rangeLabel ??= texts.rangeLabel;
  const locale = useLocale();
  const [innerSort, setInnerSort] = useState(defaultSort);
  const sort = sortProp === undefined ? innerSort : sortProp;
  const [innerPage, setInnerPage] = useState(1);

  const sorted = useMemo(() => {
    const column = sort && columns.find((c) => c.id === sort.column);
    if (manualSort || !sort || !column?.sortValue) return rows;
    const value = column.sortValue;
    const collator = new Intl.Collator(locale, { numeric: true, sensitivity: "base" });
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = value(a);
      const y = value(b);
      // Empty values go last in both directions.
      if (x == null || x === "") return y == null || y === "" ? 0 : 1;
      if (y == null || y === "") return -1;
      if (typeof x === "string" && typeof y === "string") return collator.compare(x, y) * factor;
      return (Number(x) - Number(y)) * factor;
    });
  }, [rows, sort, columns, manualSort, locale]);

  const toggleSort = (column: string) => {
    const current = sort?.column === column ? sort.direction : "none";
    const direction = NEXT[current];
    const next = direction ? { column, direction } : null;
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
    goTo(1);
  };

  const serverPaging = totalRows !== undefined;
  const total = serverPaging ? totalRows : sorted.length;
  const pageCount = pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  // Clamp: filtering can shrink the row count below the current page.
  const page = Math.min(Math.max(1, pageProp ?? innerPage), pageCount);
  function goTo(next: number) {
    if (pageProp === undefined) setInnerPage(next);
    onPageChange?.(next);
  }
  const visible = pageSize && !serverPaging ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted;

  const ids = visible.map(getRowId);
  const chosen = new Set(selected);
  const allChosen = ids.length > 0 && ids.every((id) => chosen.has(id));
  const someChosen = !allChosen && ids.some((id) => chosen.has(id));
  const setRow = (id: string, on: boolean) =>
    onSelectedChange?.(on ? [...selected, id] : selected.filter((s) => s !== id));
  const setAll = (on: boolean) =>
    onSelectedChange?.(on ? [...new Set([...selected, ...ids])] : selected.filter((s) => !ids.includes(s)));

  const span = columns.length + (selectable ? 1 : 0);
  const labelOf = (column: DataTableColumn<T>) =>
    column.mobileLabel ?? (typeof column.header === "string" ? column.header : undefined);

  const table = (
    <Table
      aria-label={ariaLabel}
      density={density}
      maxHeight={maxHeight}
      stackOnMobile={stackOnMobile}
      className={pageSize ? undefined : className}
    >
      <TableHead>
        <TableRow>
          {selectable && (
            <TableHeaderCell width="3rem">
              <Checkbox
                aria-label={selectAllLabel}
                checked={allChosen}
                indeterminate={someChosen}
                disabled={loading || ids.length === 0}
                onCheckedChange={setAll}
              />
            </TableHeaderCell>
          )}
          {columns.map((column) => (
            <TableHeaderCell
              key={column.id}
              align={column.align}
              width={column.width}
              sort={column.sortValue ? (sort?.column === column.id ? sort.direction : "none") : undefined}
              onSort={column.sortValue ? () => toggleSort(column.id) : undefined}
            >
              {column.header}
            </TableHeaderCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          Array.from({ length: loadingRows }, (_, index) => (
            <TableRow key={index}>
              {selectable && (
                <TableCell>
                  <Skeleton shape="block" width={16} height={16} />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell key={column.id} align={column.align} primary={column.primary}>
                  <Skeleton width={column.align === "end" ? 48 : "70%"} />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : visible.length === 0 ? (
          <TableRow>
            <TableCell colSpan={span} primary className="py-10 whitespace-normal">
              {empty ?? <EmptyState title={texts.empty} headingLevel={3} />}
            </TableCell>
          </TableRow>
        ) : (
          visible.map((row) => {
            const id = getRowId(row);
            const isChosen = chosen.has(id);
            return (
              <TableRow key={id} selected={selectable && isChosen}>
                {selectable && (
                  <TableCell primary className="max-sm:order-first">
                    <Checkbox
                      aria-label={rowLabel(row)}
                      checked={isChosen}
                      onCheckedChange={(on) => setRow(id, on)}
                    />
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    muted={column.muted}
                    label={labelOf(column)}
                    primary={column.primary}
                  >
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );

  if (!pageSize) return table;
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const fmt = (n: number) => formatNumber(n, locale);
  return (
    <div className={cn("grid min-w-0 gap-3", className)}>
      {table}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="m-0 text-body-sm text-muted">
            {rangeLabel(fmt(from), fmt(to), fmt(total))}
          </p>
          {pageCount > 1 && (
            <Pagination {...paginationLabels} page={page} pageCount={pageCount} onPageChange={goTo} />
          )}
        </div>
      )}
    </div>
  );
}
