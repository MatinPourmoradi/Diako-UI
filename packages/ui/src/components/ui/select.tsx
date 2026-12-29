import { Select as BaseSelect } from "@base-ui/react/select";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { fieldBox, type FieldBoxVariants, highlightedRow } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    placeholder: "Select…",
  },
  fa: {
    placeholder: "انتخاب کنید…",
  },
};

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  disabled?: boolean;
  /** Icon or avatar at inline-start of the row (and of the trigger when chosen). */
  icon?: ReactNode;
  /** A second, muted line in the list. */
  description?: string;
  /** Options with the same group are listed under that heading. */
  group?: string;
}

export interface SelectProps<T extends string = string> {
  options: SelectOption<T>[];
  value?: T | null;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  placeholder?: string;
  variant?: NonNullable<FieldBoxVariants["variant"]>;
  size?: NonNullable<FieldBoxVariants["size"]>;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Needed when there is no FormField label. */
  "aria-label"?: string;
  /** Icon at inline-start of the trigger. */
  leadingIcon?: ReactNode;
  /** Corner shape. Default follows radius-field (a pill). */
  radius?: "default" | "full" | "md" | "sm" | "none";
  /** Pick several: use values / defaultValues / onValuesChange instead of the single-value props. */
  multiple?: boolean;
  values?: T[];
  defaultValues?: T[];
  onValuesChange?: (values: T[]) => void;
  className?: string;
}

const RADIUS = {
  default: "",
  full: "rounded-full",
  md: "rounded-md",
  sm: "rounded-sm",
  none: "rounded-none",
} as const;

/** Options in their groups, in first-seen order; ungrouped options come under an empty heading. */
function groupOptions<T extends string>(options: SelectOption<T>[]) {
  // Not Map.groupBy: Safari has it only since 17.4.
  const groups = new Map<string, SelectOption<T>[]>();
  for (const option of options) {
    const label = option.group ?? "";
    const group = groups.get(label);
    if (group) group.push(option);
    else groups.set(label, [option]);
  }
  return [...groups];
}

const ChevronIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const CheckIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12.5 10 17.5 19 7" />
  </svg>
);

/** Popups grow from their trigger (--transform-origin) on Base UI's starting/ending styles (MOTION.md rule 4). */
export const popupMotion = cn(
  "origin-(--transform-origin) transition-[opacity,scale] duration-(--duration-base) ease-enter",
  "data-starting-style:scale-96 data-starting-style:opacity-0",
  "data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-ending-style:ease-exit",
);

/** The list surface shared by Select and Combobox: menu tokens, scrolls within the available height. */
export const listPopupClass = cn(
  "max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto rounded-popover border border-menu-line",
  "bg-menu p-(--pad-menu) text-body text-primary shadow-popover outline-none",
  popupMotion,
);

/** One option row in a Select or Combobox list: highlighted by pointer or arrows, check at inline-end. */
export const listItemClass = cn(
  "flex min-h-(--menu-item-height) cursor-default items-center justify-between gap-3 rounded-item px-3 outline-none select-none",
  highlightedRow,
  "data-selected:font-semibold data-disabled:cursor-not-allowed data-disabled:text-disabled",
);

function OptionRow<T extends string>({ option }: { option: SelectOption<T> }) {
  return (
    <BaseSelect.Item value={option.value} disabled={option.disabled} className={listItemClass}>
      <span className="flex min-w-0 items-center gap-2.5 py-1.5">
        {option.icon && (
          <span aria-hidden className="inline-flex shrink-0 [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]">
            {option.icon}
          </span>
        )}
        <span className="flex min-w-0 flex-col">
          <BaseSelect.ItemText className="truncate">{option.label}</BaseSelect.ItemText>
          {option.description && (
            <span className="truncate text-caption font-normal text-muted">{option.description}</span>
          )}
        </span>
      </span>
      <BaseSelect.ItemIndicator className="inline-flex size-(--icon-sm) shrink-0">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

/** A pill trigger that opens a list of options (Base UI Select): type-ahead, arrow keys, Escape returns focus. */
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  variant,
  size,
  invalid = false,
  required,
  leadingIcon,
  radius = "default",
  multiple = false,
  values,
  defaultValues,
  onValuesChange,
  className,
  "aria-label": ariaLabel,
  ...props
}: SelectProps<T>) {
  const texts = useText(TEXT);
  placeholder ??= texts.placeholder;
  const container = useOverlayContainer();
  const field = useFormField();
  const describedBy = useInputGroupDescribedBy();
  const labelOf = (item: T) => options.find((option) => option.value === item);
  const groups = groupOptions(options);

  const parts = (
    <>
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-required={required || field.required || undefined}
        {...(invalid && { "aria-invalid": true })}
        className={cn(
          fieldBox({ variant, size }),
          RADIUS[radius],
          "group/select cursor-pointer justify-between text-start outline-none",
          "data-popup-open:border-field-line-focus data-popup-open:shadow-focus",
          className,
        )}
      >
        {leadingIcon && (
          <span aria-hidden className="inline-flex shrink-0 text-muted">
            {leadingIcon}
          </span>
        )}
        <BaseSelect.Value
          placeholder={placeholder}
          className="flex min-w-0 flex-1 items-center gap-2 truncate data-placeholder:text-field-placeholder"
        >
          {(current: T | T[] | null) => {
            if (Array.isArray(current)) {
              return current.length
                ? current.map((item) => labelOf(item)?.label ?? item).join(", ")
                : placeholder;
            }
            if (current === null) return placeholder;
            const option = labelOf(current);
            return (
              <>
                {option?.icon && (
                  <span aria-hidden className="inline-flex shrink-0">
                    {option.icon}
                  </span>
                )}
                <span className="truncate">{option?.label ?? current}</span>
              </>
            );
          }}
        </BaseSelect.Value>
        <BaseSelect.Icon className="inline-flex shrink-0 text-muted transition-[rotate] duration-(--duration-base) ease-standard group-data-popup-open/select:rotate-180">
          <ChevronIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal container={container}>
        <BaseSelect.Positioner
          alignItemWithTrigger={false}
          sideOffset={4}
          align="start"
          className="z-(--z-dropdown) outline-none"
        >
          <BaseSelect.Popup className={listPopupClass}>
            <BaseSelect.List>
              {groups.map(([group, items]) =>
                group ? (
                  <BaseSelect.Group key={group}>
                    <BaseSelect.GroupLabel className="px-3 pt-2 pb-1 text-caption font-medium text-muted">
                      {group}
                    </BaseSelect.GroupLabel>
                    {items.map((option) => (
                      <OptionRow key={option.value} option={option} />
                    ))}
                  </BaseSelect.Group>
                ) : (
                  items.map((option) => <OptionRow key={option.value} option={option} />)
                ),
              )}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </>
  );

  return multiple ? (
    <BaseSelect.Root<T, true>
      {...props}
      modal={!container}
      multiple
      items={options}
      value={values}
      defaultValue={defaultValues}
      onValueChange={(next) => onValuesChange?.(next)}
      required={required}
    >
      {parts}
    </BaseSelect.Root>
  ) : (
    <BaseSelect.Root<T>
      {...props}
      modal={!container}
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => next !== null && onValueChange?.(next)}
      required={required}
    >
      {parts}
    </BaseSelect.Root>
  );
}
