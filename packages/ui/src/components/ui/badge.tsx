import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

const badgeVariants = cva(
  [
    "inline-flex shrink-0 items-center gap-1 rounded-badge font-medium whitespace-nowrap tabular-nums",
    "[&_svg]:size-(--icon-sm) [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
  ],
  {
    variants: {
      tone: {
        neutral: "bg-badge-neutral text-on-badge-neutral",
        brand: "bg-brand text-on-brand",
        accent: "bg-accent text-on-accent",
        success: "bg-success text-on-success",
        warning: "bg-warning text-on-warning",
        danger: "bg-danger text-on-danger",
        info: "bg-info text-on-info",
        inverse: "bg-inverse text-on-inverse",
        up: "bg-delta-up text-on-delta-up",
        down: "bg-delta-down text-on-delta-down",
      },
      variant: { solid: "", soft: "" },
      size: {
        sm: "h-4.5 px-1.5 text-label-sm",
        md: "h-(--badge-height) px-2 text-label-sm",
      },
      count: { true: "justify-center px-1.5", false: "" },
    },
    compoundVariants: [
      { variant: "soft", tone: "brand", class: "bg-brand-subtle text-brand-ink" },
      { variant: "soft", tone: ["accent", "success"], class: "bg-success-subtle text-success-ink" },
      { variant: "soft", tone: "warning", class: "bg-warning-subtle text-warning-ink" },
      { variant: "soft", tone: "danger", class: "bg-danger-subtle text-danger-ink" },
      { variant: "soft", tone: "info", class: "bg-info-subtle text-info-ink" },
      { count: true, size: "sm", class: "min-w-4.5" },
      { count: true, size: "md", class: "min-w-(--badge-height)" },
    ],
    defaultVariants: { tone: "neutral", variant: "solid", size: "md", count: false },
  },
);

type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ComponentProps<"span"> {
  /** `up` and `down` are the KPI delta tones (lime and violet). */
  tone?: NonNullable<BadgeVariants["tone"]>;
  /** `soft` is a tint with tone-coloured text, for alerts and quiet status. */
  variant?: NonNullable<BadgeVariants["variant"]>;
  size?: NonNullable<BadgeVariants["size"]>;
  /** A dot at inline-start in the text colour. */
  dot?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

/** Counts and deltas pop in, and pop again when their value changes. */
const POPS: BadgeProps["tone"][] = ["up", "down"];

/**
 * A small pill for status, counts and deltas. A number as children renders a centred count.
 * Status must never rest on colour alone: keep a word, sign or icon in it.
 */
export function Badge({
  tone = "neutral",
  variant,
  size,
  dot = false,
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  const count = typeof children === "number";
  const pops = count || POPS.includes(tone);
  return (
    <span
      // Re-mounting on a new value replays the pop.
      key={pops ? String(children) : undefined}
      {...props}
      className={cn(badgeVariants({ tone, variant, size, count }), pops && "animate-badge-pop", className)}
    >
      {dot && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" />}
      {icon && (
        <span aria-hidden className="inline-flex">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
