import { useMemo, useState, type ReactNode } from "react";
import { useLocale } from "../../lib/halo-provider.tsx";
import { Checkbox } from "./checkbox.tsx";
import { EmptyState } from "./empty-state.tsx";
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
  rowLabel = (row) => `Select ${getRowId(row)}`,
  selectAllLabel = "Select all rows",
  loading = false,
  loadingRows = 5,
  empty,
  density,
  maxHeight,
  stackOnMobile = false,
  className,
}: DataTableProps<T>) {
  const locale = useLocale();
  const [innerSort, setInnerSort] = useState(defaultSort);
  const sort = sortProp === undefined ? innerSort : sortProp;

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
  };

  const ids = sorted.map(getRowId);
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

  return (
    <Table
      aria-label={ariaLabel}
      density={density}
      maxHeight={maxHeight}
      stackOnMobile={stackOnMobile}
      className={className}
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
        ) : sorted.length === 0 ? (
          <TableRow>
            <TableCell colSpan={span} primary className="py-10 whitespace-normal">
              {empty ?? <EmptyState title="No results" headingLevel={3} />}
            </TableCell>
          </TableRow>
        ) : (
          sorted.map((row) => {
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
}
