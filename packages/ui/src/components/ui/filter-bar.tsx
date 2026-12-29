import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Chip } from "./chip.tsx";
import { DropdownMenu } from "./dropdown-menu.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    label: "Filters",
    addLabel: "Add filter",
    clearLabel: "Clear all",
    removeLabel: (filter: { field: string; value: string }) =>
      `Remove filter ${filter.field}: ${filter.value}`,
  },
  fa: {
    label: "فیلترها",
    addLabel: "افزودن فیلتر",
    clearLabel: "پاک کردن همه",
    removeLabel: (filter: { field: string; value: string }) => `حذف فیلتر ${filter.field}: ${filter.value}`,
  },
};

export interface AppliedFilter {
  id: string;
  /** "Status". */
  field: string;
  /** "Active, Invited". */
  value: string;
}

export interface FilterBarProps {
  /** Applied filters, each shown as "Field: value" with a remove button. Never hide them behind a counter. */
  filters: AppliedFilter[];
  onRemove: (id: string) => void;
  /** Fields the dashed chip offers in a menu. */
  fields?: { id: string; label: string }[];
  /** Called with the chosen field (from fields), or with no argument when fields is not given: open your own picker. */
  onAdd?: (fieldId?: string) => void;
  /** Shown once two or more filters are applied. */
  onClear?: () => void;
  /** Sort Select and view SegmentedControl at inline-end. */
  end?: ReactNode;
  /** Visible label at inline-start. Default "Filters". */
  label?: string;
  addLabel?: string;
  clearLabel?: string;
  /** Name of each chip's remove button. Default "Remove filter Status: Active". */
  removeLabel?: (filter: AppliedFilter) => string;
  className?: string;
}

const PlusIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    className="size-(--icon-sm)"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const DASHED =
  "inline-flex h-(--control-sm) shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-(--border-strong) px-3 text-label-sm text-secondary outline-none " +
  "transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus";

/**
 * A row of applied filter chips, an add-filter chip, and sort and view controls above a list or table.
 * "Clear all" appears once two or more filters are applied. Wraps on narrow screens.
 */
export function FilterBar({
  filters,
  onRemove,
  fields,
  onAdd,
  onClear,
  end,
  label,
  addLabel,
  clearLabel,
  removeLabel,
  className,
}: FilterBarProps) {
  const texts = useText(TEXT);
  label ??= texts.label;
  addLabel ??= texts.addLabel;
  clearLabel ??= texts.clearLabel;
  removeLabel ??= texts.removeLabel;
  const barRef = useRef<HTMLDivElement>(null);
  /** The place in the bar of a button that is about to go away while it has focus. */
  const leaving = useRef<number | null>(null);
  const buttons = () => [...(barRef.current?.querySelectorAll<HTMLElement>("button") ?? [])];
  const noteFocus = () => {
    const at = buttons().findIndex((button) => button === document.activeElement);
    leaving.current = at < 0 ? null : at;
  };
  // The button that was pressed is gone: focus goes to what took its place, instead of getting lost.
  useLayoutEffect(() => {
    const at = leaving.current;
    leaving.current = null;
    if (at === null || barRef.current?.contains(document.activeElement)) return;
    const left = buttons();
    left[Math.min(at, left.length - 1)]?.focus();
  }, [filters]);

  const addButton = (
    <button type="button" className={DASHED} onClick={fields ? undefined : () => onAdd?.()}>
      <PlusIcon />
      {addLabel}
    </button>
  );

  return (
    <div
      ref={barRef}
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      <span aria-hidden className="text-[13px] text-muted">
        {label}
      </span>
      {filters.map((filter) => (
        <Chip
          key={filter.id}
          onRemove={() => {
            noteFocus();
            onRemove(filter.id);
          }}
          removeLabel={removeLabel(filter)}
        >{`${filter.field}: ${filter.value}`}</Chip>
      ))}
      {onAdd &&
        (fields ? (
          <DropdownMenu
            align="start"
            trigger={addButton}
            items={fields.map((field) => ({ label: field.label, onSelect: () => onAdd(field.id) }))}
          />
        ) : (
          addButton
        ))}
      {onClear && filters.length >= 2 && (
        <button
          type="button"
          onClick={() => {
            noteFocus();
            onClear();
          }}
          className="h-(--control-sm) cursor-pointer rounded-control px-2 text-label-sm text-secondary outline-none hover:text-primary hover:underline focus-visible:shadow-focus"
        >
          {clearLabel}
        </button>
      )}
      {end && <div className="ms-auto flex flex-wrap items-center gap-2">{end}</div>}
    </div>
  );
}
