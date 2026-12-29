import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { useCallback, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { fieldBox, fieldControl, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { CheckIcon, listItemClass, listPopupClass } from "./select.tsx";
import { Spinner } from "./spinner.tsx";
import { CloseIcon } from "./status-icons.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";
import { searchText } from "../../lib/format.ts";

const TEXT = {
  en: {
    emptyText: "No results",
    createLabel: (query: string) => `Create “${query}”`,
    clearLabel: "Clear",
    loadingLabel: "Loading…",
  },
  fa: {
    emptyText: "نتیجه‌ای پیدا نشد",
    createLabel: (query: string) => `ساختن «${query}»`,
    clearLabel: "پاک کردن",
    loadingLabel: "در حال بارگذاری…",
  },
};

export interface ComboboxOption<T extends string = string> {
  value: T;
  label: string;
  /** An icon or Avatar at inline-start of the row. */
  icon?: ReactNode;
  /** A second, muted line under the label. */
  description?: string;
  disabled?: boolean;
}

export interface ComboboxProps<T extends string = string> {
  options: ComboboxOption<T>[];
  /** Controlled value; null while nothing is chosen. */
  value?: T | null;
  onValueChange: (value: T | null) => void;
  /** Async search: called as the user types, and the list shows options as given (no local filtering). */
  onSearch?: (query: string) => void;
  /** Shows a Spinner at inline-end and hides the empty message. */
  loading?: boolean;
  emptyText?: string;
  /** Offers "Create ‘x’" when nothing matches exactly; picking it calls onCreate. */
  creatable?: boolean;
  onCreate?: (query: string) => void;
  /** The create row's text. Default: Create “x”. */
  createLabel?: (query: string) => string;
  placeholder?: string;
  size?: NonNullable<FieldBoxVariants["size"]>;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Needed when there is no FormField label. */
  "aria-label"?: string;
  clearLabel?: string;
  /** Read out while loading. Default "Loading…". */
  loadingLabel?: string;
  className?: string;
}

interface Row<T extends string> extends ComboboxOption<T> {
  create?: boolean;
}

const SearchIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5 21 21" />
  </svg>
);
const PlusIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/** Bolds the first match of the query in a label (never coloured). Plain string search, no RegExp. */
export function highlightMatch(label: string, query: string): ReactNode {
  const q = searchText(query.trim());
  const at = q ? searchText(label).indexOf(q) : -1;
  if (at < 0) return label;
  return (
    <>
      {label.slice(0, at)}
      <mark className="bg-transparent font-bold text-inherit">{label.slice(at, at + q.length)}</mark>
      {label.slice(at + q.length)}
    </>
  );
}

/**
 * Base UI wipes everything that is chosen when Escape is pressed while the list is closed. Escape here only closes
 * the list; pressed again it goes on to whatever is around the field, such as a Modal.
 */
export function keepOnEscape(details: BaseCombobox.Root.ChangeEventDetails) {
  if (details.reason !== "escape-key") return false;
  details.cancel();
  details.allowPropagation();
  return true;
}

/** Base UI's own filter, on text that is the same whichever keyboard wrote it. */
export function useLabelFilter() {
  const { contains } = BaseCombobox.useFilter({ multiple: true });
  return useCallback(
    (option: { label: string }, query: string) => contains(searchText(option.label), searchText(query)),
    [contains],
  );
}

/**
 * A text field that filters a list of options as you type (Base UI Combobox): arrows move the highlight,
 * Enter picks, Escape closes. Matches are bold. For async search pass onSearch and loading; for free entry
 * pass creatable and onCreate. Under seven options use Select.
 */
export function Combobox<T extends string = string>({
  options,
  value,
  onValueChange,
  onSearch,
  loading = false,
  emptyText,
  creatable = false,
  onCreate,
  createLabel,
  placeholder,
  size = "md",
  invalid = false,
  disabled,
  required,
  name,
  "aria-label": ariaLabel,
  clearLabel,
  loadingLabel,
  className,
}: ComboboxProps<T>) {
  const texts = useText(TEXT);
  emptyText ??= texts.emptyText;
  createLabel ??= texts.createLabel;
  clearLabel ??= texts.clearLabel;
  loadingLabel ??= texts.loadingLabel;
  const container = useOverlayContainer();
  const field = useFormField();
  const filter = useLabelFilter();
  const describedBy = useInputGroupDescribedBy();
  const [query, setQuery] = useState("");
  // Async results change under the field: keep the picked option so the input never goes blank.
  const [picked, setPicked] = useState<ComboboxOption<T> | null>(null);
  const selected =
    value == null
      ? null
      : (options.find((option) => option.value === value) ?? (picked?.value === value ? picked : null));

  const trimmed = query.trim();
  const exact = options.some((option) => searchText(option.label) === searchText(trimmed));
  const rows: Row<T>[] =
    creatable && trimmed && !exact && !loading
      ? [...options, { value: `\u0000create:${trimmed}` as T, label: trimmed, create: true }]
      : options;

  return (
    <BaseCombobox.Root<Row<T>>
      items={rows}
      value={selected}
      onValueChange={(next, details) => {
        if (keepOnEscape(details)) return;
        if (next?.create) {
          onCreate?.(next.label);
          return;
        }
        setPicked(next);
        onValueChange(next ? next.value : null);
      }}
      onInputValueChange={(next, details) => {
        if (keepOnEscape(details)) return;
        // A pick fills the input with its label: only typing counts as a search.
        const typed = details.reason === "input-change" || details.reason === "input-clear";
        setQuery(typed ? next : "");
        if (typed) onSearch?.(next);
      }}
      itemToStringLabel={(row) => row.label}
      isItemEqualToValue={(a, b) => a.value === b.value}
      filter={onSearch ? null : filter}
      disabled={disabled}
      required={required}
      name={name}
    >
      <BaseCombobox.InputGroup className={cn(fieldBox({ size }), "cursor-text pe-1.5", className)}>
        <span aria-hidden className="inline-flex shrink-0 text-muted">
          <SearchIcon />
        </span>
        <BaseCombobox.Input
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-required={required || field.required || undefined}
          {...(invalid && { "aria-invalid": true })}
          className={cn(fieldControl, "h-full")}
        />
        {loading ? (
          <Spinner size="sm" className="me-1.5 text-muted" />
        ) : (
          <BaseCombobox.Clear
            aria-label={clearLabel}
            className={cn(
              "inline-grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted outline-none",
              "transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus",
              "[&_svg]:size-(--icon-sm)!",
            )}
          >
            <CloseIcon />
          </BaseCombobox.Clear>
        )}
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal container={container}>
        <BaseCombobox.Positioner sideOffset={4} align="start" className="z-(--z-dropdown) outline-none">
          <BaseCombobox.Popup className={cn(listPopupClass, "empty:hidden")}>
            <BaseCombobox.Status className="sr-only">{loading ? loadingLabel : null}</BaseCombobox.Status>
            {!loading && (
              <BaseCombobox.Empty className="px-3 py-4 text-center text-body-sm text-muted empty:hidden">
                {emptyText}
              </BaseCombobox.Empty>
            )}
            <BaseCombobox.List>
              {(row: Row<T>) => (
                <BaseCombobox.Item
                  key={row.value}
                  value={row}
                  disabled={row.disabled}
                  className={cn(listItemClass, "py-2")}
                >
                  {row.create ? (
                    <span className="flex min-w-0 items-center gap-2.5 text-secondary [&_svg]:size-(--icon-sm)">
                      <PlusIcon />
                      <span className="truncate">{createLabel(row.label)}</span>
                    </span>
                  ) : (
                    <span className="flex min-w-0 items-center gap-2.5">
                      {row.icon && (
                        <span className="inline-flex shrink-0 [&_svg]:size-(--icon-md)">{row.icon}</span>
                      )}
                      <span className="grid min-w-0">
                        <span className="truncate">{highlightMatch(row.label, query)}</span>
                        {row.description && (
                          <span className="truncate text-body-sm font-normal text-muted">
                            {row.description}
                          </span>
                        )}
                      </span>
                    </span>
                  )}
                  <BaseCombobox.ItemIndicator className="inline-flex size-(--icon-sm) shrink-0">
                    <CheckIcon />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
