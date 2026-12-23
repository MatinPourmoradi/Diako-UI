import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { useState, type RefCallback } from "react";
import { cn } from "../../lib/cn.ts";
import { useMagnetic } from "../../lib/motion.ts";

const cta = cva(
  [
    "group/cta inline-flex shrink-0 cursor-pointer items-center rounded-control font-medium whitespace-nowrap no-underline outline-none",
    "transition-[scale] duration-(--duration-micro) ease-standard active:scale-(--scale-press) focus-visible:shadow-focus",
    "disabled:pointer-events-none disabled:opacity-(--opacity-disabled)",
  ],
  {
    variants: {
      tone: {
        ink: "bg-button-primary text-on-button-primary [--cta-disc:var(--button-primary-text)] [--cta-arrow:var(--button-primary-bg)]",
        brand:
          "bg-button-brand text-on-button-brand [--cta-disc:var(--button-brand-text)] [--cta-arrow:var(--button-brand-bg)]",
        accent: "bg-accent text-on-accent [--cta-disc:var(--on-accent)] [--cta-arrow:var(--accent)]",
      },
      size: {
        md: "h-(--control-md) gap-3 ps-(--pad-control-x) pe-1.5 text-label [--cta-disc-size:1.875rem]",
        lg: "h-(--control-lg) gap-4 ps-(--pad-control-x-lg) pe-1.5 text-label-lg [--cta-disc-size:var(--disc-md)]",
      },
    },
    defaultVariants: { tone: "ink", size: "lg" },
  },
);

export interface CtaButtonProps extends useRender.ComponentProps<"button">, VariantProps<typeof cta> {
  /** Opt-in GSAP pull toward a fine pointer (max 6px); off under reduced motion and on touch. */
  magnetic?: boolean;
}

/**
 * The one forward action of a view: a pill whose arrow disc slides toward inline-end on hover.
 * Never two side by side; every other command is a Button.
 */
export function CtaButton({
  ref,
  render,
  tone,
  size,
  magnetic = false,
  type,
  className,
  children,
  ...props
}: CtaButtonProps) {
  // The element arrives through a callback ref, so the magnetic hook can attach once it exists.
  const [element, setElement] = useState<HTMLElement | null>(null);
  useMagnetic(element, { enabled: magnetic });
  return useRender({
    defaultTagName: "button",
    render,
    ref: ref ? [ref, setElement as RefCallback<HTMLElement>] : (setElement as RefCallback<HTMLElement>),
    props: mergeProps(
      {
        className: cn(cta({ tone, size }), className),
        type: render === undefined ? (type ?? "button") : type,
        children: (
          <>
            {children}
            <span
              aria-hidden
              className={cn(
                "inline-grid size-(--cta-disc-size) shrink-0 place-items-center rounded-[max(0px,calc(var(--radius-control)-0.375rem))]",
                "bg-(--cta-disc) text-(--cta-arrow) transition-[translate] duration-(--duration-base) ease-expo",
                "group-hover/cta:translate-x-[calc(var(--travel-sm)*var(--hl-dir))]",
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-(--icon-md) rtl:-scale-x-100"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </>
        ),
      },
      props,
    ),
  });
}
