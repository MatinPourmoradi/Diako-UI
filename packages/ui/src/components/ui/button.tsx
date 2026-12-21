import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { useState, type MouseEvent, type ReactNode, type RefCallback } from "react";
import { cn } from "../../lib/cn.ts";
import { useMagnetic } from "../../lib/motion.ts";
import { Spinner } from "./spinner.tsx";

export const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none",
    "rounded-control border border-transparent font-medium no-underline",
    "transition-[background-color,border-color,color,scale] duration-(--duration-fast) ease-standard",
    "active:scale-(--scale-press) active:duration-(--duration-micro)",
    "focus-visible:shadow-focus",
    "disabled:pointer-events-none disabled:opacity-(--opacity-disabled)",
    "aria-disabled:pointer-events-none aria-disabled:not-data-loading:opacity-(--opacity-disabled)",
    "[&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
  ],
  {
    variants: {
      variant: {
        primary: "bg-button-primary text-on-button-primary hover:bg-button-primary-hover",
        brand:
          "bg-button-brand text-on-button-brand hover:bg-button-brand-hover active:bg-button-brand-pressed",
        secondary:
          "border-button-secondary-line bg-button-secondary text-on-button-secondary hover:bg-button-ghost-hover",
        soft: "bg-button-soft text-on-button-secondary hover:bg-button-ghost-hover",
        ghost: "bg-transparent text-on-button-secondary hover:bg-button-ghost-hover",
        danger: "bg-button-danger text-on-button-danger hover:bg-button-danger-hover",
        link: "bg-transparent text-brand-ink underline underline-offset-3",
      },
      size: {
        sm: "h-(--control-sm) gap-(--space-1-5) px-(--pad-control-x-sm) text-label-sm [&_svg]:size-(--icon-sm)",
        md: "h-(--control-md) gap-(--gap-inline) px-(--pad-control-x) text-label rtl:text-fa-label [&_svg]:size-(--icon-md)",
        lg: "h-(--control-lg) gap-(--gap-inline) px-(--pad-control-x-lg) text-label-lg [&_svg]:size-(--icon-md)",
      },
      block: { true: "flex w-full", false: "" },
    },
    compoundVariants: [{ variant: "link", class: "px-0" }],
    defaultVariants: { variant: "primary", size: "md", block: false },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonState extends Record<string, unknown> {
  disabled: boolean;
  loading: boolean;
}

export interface ButtonProps extends useRender.ComponentProps<"button", ButtonState> {
  variant?: NonNullable<ButtonVariants["variant"]>;
  size?: NonNullable<ButtonVariants["size"]>;
  leadingIcon?: ReactNode;
  /** Nudges toward inline-end on hover. Add `rtl:-scale-x-100` to directional icons (arrows, chevrons). */
  trailingIcon?: ReactNode;
  /** Shows a spinner, keeps the width, sets aria-busy and ignores clicks. */
  loading?: boolean;
  /** Fill the row. */
  block?: boolean;
  /** Corner shape. Default follows the panel's control radius (`radius-control`). */
  radius?: "default" | "full" | "md" | "sm" | "none";
  /** A small pull toward the pointer on hover (GSAP); off under reduced motion. */
  magnetic?: boolean;
}

const RADIUS = {
  default: "",
  full: "rounded-full",
  md: "rounded-md",
  sm: "rounded-sm",
  none: "rounded-none",
} as const;

/** Decorative icon slot; the button's text is its accessible name. */
function IconSlot({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex", className)}>
      {children}
    </span>
  );
}

/** Decorative here: the button itself carries aria-busy. */
const ButtonSpinner = () => <Spinner aria-hidden />;

const TRAILING_NUDGE =
  "transition-[translate] duration-(--duration-fast) ease-expo " +
  "group-hover/button:translate-x-[calc(var(--travel-xs)*var(--hl-dir))]";

/**
 * Pill-shaped action. `primary` (ink) is the default call to action; `brand` (violet) is reserved for the
 * single promotional action of a view. Renders a `<button type="button">` unless `render` swaps the element.
 */
export function Button({
  ref,
  render,
  variant,
  size,
  block,
  radius = "default",
  magnetic = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled = false,
  type,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const isNativeButton = render === undefined;
  // The element arrives through a callback ref, so the magnetic hook can attach once it exists.
  const [element, setElement] = useState<HTMLElement | null>(null);
  useMagnetic(element, { enabled: magnetic });
  const inactive = loading || disabled;
  // A disabled native button leaves the tab order; a loading one keeps focus and is only aria-disabled.
  const nativeDisabled = isNativeButton && disabled;
  // Without a leading icon there is no slot to swap, so the spinner covers the content and the width holds.
  const coverContent = loading && !leadingIcon;
  const hiddenWhileLoading = coverContent ? "opacity-0" : undefined;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (inactive) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return useRender({
    defaultTagName: "button",
    render,
    ref: ref ? [ref, setElement as RefCallback<HTMLElement>] : (setElement as RefCallback<HTMLElement>),
    state: { disabled, loading },
    props: mergeProps(
      {
        className: cn(buttonVariants({ variant, size, block }), RADIUS[radius], className),
        type: isNativeButton ? (type ?? "button") : type,
        disabled: nativeDisabled || undefined,
        "aria-disabled": (inactive && !nativeDisabled) || undefined,
        "aria-busy": loading || undefined,
        "data-loading": loading ? "" : undefined,
        onClick: handleClick,
        children: (
          <>
            {leadingIcon && <IconSlot>{loading ? <ButtonSpinner /> : leadingIcon}</IconSlot>}
            {children != null && (
              <span className={cn("inline-flex items-center", hiddenWhileLoading)}>{children}</span>
            )}
            {trailingIcon && (
              <IconSlot className={cn(TRAILING_NUDGE, hiddenWhileLoading)}>{trailingIcon}</IconSlot>
            )}
            {coverContent && (
              <span aria-hidden className="absolute inset-0 grid place-items-center">
                <ButtonSpinner />
              </span>
            )}
          </>
        ),
      },
      props,
    ),
  });
}
