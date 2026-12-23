import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

const card = cva(
  "nests flex min-w-0 flex-col rounded-card border text-primary [--corner:var(--radius-card)]",
  {
    variants: {
      variant: {
        outline: "border-card-line bg-card shadow-card",
        /** For cards nested in a Tile: no ground, no border, no padding. */
        flat: "border-transparent bg-transparent",
        sunken: "border-transparent bg-sunken",
        elevated: "border-transparent bg-card shadow-md",
      },
      padding: {
        default: "gap-4 p-(--pad-card) [--inset:var(--pad-card)]",
        compact: "gap-3 p-(--pad-card-compact) [--inset:var(--pad-card-compact)]",
      },
      interactive: {
        true:
          "cursor-pointer no-underline outline-none transition-[translate,border-color] duration-(--duration-base) ease-standard " +
          "hover:-translate-y-(--travel-xs) hover:border-card-line-hover hover:shadow-card-hover focus-visible:shadow-focus",
        false: "",
      },
    },
    compoundVariants: [{ variant: "flat", class: "p-0 [--inset:0px]" }],
    defaultVariants: { variant: "outline", padding: "default", interactive: false },
  },
);

type CardVariants = VariantProps<typeof card>;

export interface CardProps extends Omit<useRender.ComponentProps<"div">, "title"> {
  variant?: NonNullable<CardVariants["variant"]>;
  padding?: NonNullable<CardVariants["padding"]>;
  /** One link or button for the whole card (pass `render`); never nest other controls inside. */
  interactive?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  /** At most two controls at inline-end of the header. */
  actions?: ReactNode;
  footer?: ReactNode;
}

/**
 * A boxed container for one topic in pages, forms and dialogs: header, body, optional footer. On bento
 * dashboards use Tile instead. Resting cards have a border and no shadow.
 */
export function Card({
  ref,
  render,
  variant,
  padding,
  interactive = false,
  title,
  description,
  actions,
  footer,
  className,
  children,
  ...props
}: CardProps) {
  const hasHeader = Boolean(title || description || actions);
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: mergeProps(
      {
        className: cn(card({ variant, padding, interactive }), className),
        children: (
          <>
            {hasHeader && (
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-0.5">
                  {title && <h3 className="text-h4">{title}</h3>}
                  {description && <p className="text-body-sm text-muted">{description}</p>}
                </div>
                {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
              </div>
            )}
            {children}
            {footer && (
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-subtle pt-4">
                {footer}
              </div>
            )}
          </>
        ),
      },
      props,
    ),
  });
}
