import { Select as BaseSelect } from "@base-ui/react/select";
import { cn } from "../../lib/cn.ts";
import { fieldBox, type FieldBoxVariants } from "./field-box.ts";
import { useFormField } from "./form-field.tsx";
import { useInputGroupDescribedBy } from "./input-group.tsx";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  disabled?: boolean;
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
  className?: string;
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
export const listItemClass =
  "flex min-h-(--menu-item-height) cursor-default items-center justify-between gap-3 rounded-item px-3 outline-none select-none " +
  "data-highlighted:bg-menu-item-hover data-selected:font-semibold data-disabled:cursor-not-allowed data-disabled:text-disabled";

/** A pill trigger that opens a list of options (Base UI Select): type-ahead, arrow keys, Escape returns focus. */
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select…",
  variant,
  size,
  invalid = false,
  required,
  className,
  "aria-label": ariaLabel,
  ...props
}: SelectProps<T>) {
  const field = useFormField();
  const describedBy = useInputGroupDescribedBy();
  return (
    <BaseSelect.Root<T>
      {...props}
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => next !== null && onValueChange?.(next)}
      required={required}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-required={required || field.required || undefined}
        {...(invalid && { "aria-invalid": true })}
        className={cn(
          fieldBox({ variant, size }),
          "group/select cursor-pointer justify-between text-start outline-none",
          "data-popup-open:border-field-line-focus data-popup-open:shadow-focus",
          className,
        )}
      >
        <BaseSelect.Value
          placeholder={placeholder}
          className="min-w-0 flex-1 truncate data-placeholder:text-field-placeholder"
        />
        <BaseSelect.Icon className="inline-flex shrink-0 text-muted transition-[rotate] duration-(--duration-base) ease-standard group-data-popup-open/select:rotate-180">
          <ChevronIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          alignItemWithTrigger={false}
          sideOffset={4}
          align="start"
          className="z-(--z-dropdown) outline-none"
        >
          <BaseSelect.Popup className={listPopupClass}>
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={listItemClass}
                >
                  <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="inline-flex size-(--icon-sm) shrink-0">
                    <CheckIcon />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
