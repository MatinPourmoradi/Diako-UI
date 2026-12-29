import { cva, type VariantProps } from "class-variance-authority";

/**
 * The visual box shared by every text field (Input, Textarea, and later NumberInput, PasswordInput,
 * Select triggers): border, fill, focus ring and the invalid / disabled states, all read from field tokens.
 * Invalid and disabled are detected from the native control inside (`:has`), so the box never drifts from it.
 */
export const fieldBox = cva(
  [
    "flex w-full min-w-0 items-center gap-2 border text-body text-on-field",
    "transition-[border-color,background-color] duration-(--duration-fast) ease-standard",
    "focus-within:shadow-focus",
    "has-[[aria-invalid=true]]:border-field-line-invalid! has-[[data-invalid]]:border-field-line-invalid!",
    // A box that is itself the control (the Select trigger).
    "aria-invalid:border-field-line-invalid! data-invalid:border-field-line-invalid!",
    "disabled:cursor-not-allowed disabled:border-default! disabled:bg-field-disabled! disabled:text-disabled",
    "has-disabled:cursor-not-allowed has-disabled:border-default! has-disabled:bg-field-disabled! has-disabled:text-disabled",
  ],
  {
    variants: {
      variant: {
        outline:
          "border-field-line bg-field hover:border-field-line-hover focus-within:border-field-line-focus",
        // On the hover colour the placeholder is too pale to read.
        soft: "border-transparent bg-field-soft hover:bg-hover hover:[--field-placeholder:var(--text-secondary)]",
        // A bottom line only, for dense or editorial forms; the line thickens on focus.
        underline:
          "rounded-none! border-x-0 border-t-0 border-field-line bg-transparent ps-0 pe-0 hover:border-field-line-hover focus-within:border-field-line-focus focus-within:shadow-[inset_0_-1px_0_var(--color-field-line-focus)]",
      },
      size: {
        sm: "h-(--control-sm) px-3 [&_svg]:size-(--icon-sm)",
        md: "h-(--control-md) px-(--pad-field-x) [&_svg]:size-(--icon-md)",
        lg: "h-(--control-lg) px-5 [&_svg]:size-(--icon-md)",
      },
      shape: {
        field: "rounded-field",
        area: "h-auto min-h-24 items-stretch rounded-[var(--radius-box,var(--radius-field-area))] py-3",
      },
    },
    defaultVariants: { variant: "outline", size: "md", shape: "field" },
  },
);

export type FieldBoxVariants = VariantProps<typeof fieldBox>;

/**
 * The native control inside the box: transparent, borderless, text at the reading edge. The browser's own
 * number spinners are removed; steppers come from NumberInput, in Diako's design.
 */
export const fieldControl =
  "min-w-0 flex-1 bg-transparent text-start outline-none placeholder:text-field-placeholder disabled:cursor-not-allowed " +
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

/** On a highlighted row muted text is too pale to read, so everything muted inside it goes one step darker. */
export const highlightedRow =
  "data-highlighted:bg-menu-item-hover data-highlighted:[--text-muted:var(--text-secondary)]";
