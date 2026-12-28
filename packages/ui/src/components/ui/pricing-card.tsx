import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button } from "./button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    currentLabel: "Current plan",
  },
  fa: {
    currentLabel: "طرح فعلی",
  },
};

export interface PricingCardProps {
  /** Plan name; rendered as a heading. */
  name: string;
  /** Formatted price with currency, in locale digits ("$12", "۴۹۰٬۰۰۰ تومان"). */
  price: ReactNode;
  /** "/ seat / month". Read together with the price. */
  period?: ReactNode;
  /** One line under the name ("For small teams"). */
  description?: ReactNode;
  features: ReactNode[];
  cta: { label: string; onClick?: () => void; href?: string; disabled?: boolean; loading?: boolean };
  /** The one recommended plan in a set: ink card with a lime action. */
  featured?: boolean;
  /** Badge beside the name, e.g. <Badge>Popular</Badge>. */
  badge?: ReactNode;
  /** The workspace is on this plan: the action becomes a disabled currentLabel. */
  current?: boolean;
  currentLabel?: string;
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

const CheckIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mt-0.5 size-(--icon-sm) shrink-0"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * A plan card: name, price, features and one action. Show 2–4 in a Grid with one featured plan at most; a
 * billing-period SegmentedControl goes above the set.
 */
export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  featured = false,
  badge,
  current = false,
  currentLabel,
  headingLevel = 3,
  className,
}: PricingCardProps) {
  const texts = useText(TEXT);
  currentLabel ??= texts.currentLabel;
  const Heading = `h${headingLevel}` as "h3";
  const label = current ? currentLabel : cta.label;
  return (
    <article
      className={cn(
        "flex flex-col gap-5 nests rounded-overlay border p-(--pad-card) [--corner:var(--radius-overlay)] [--inset:var(--pad-card)]",
        featured ? "border-inverse bg-inverse text-on-inverse" : "border-card-line bg-card text-primary",
        className,
      )}
    >
      <div className="grid gap-1">
        <div className="flex items-center justify-between gap-3">
          <Heading className="m-0 text-base font-semibold">{name}</Heading>
          {badge}
        </div>
        {description && (
          <p className={cn("m-0 text-body-sm", featured ? "opacity-72" : "text-secondary")}>{description}</p>
        )}
      </div>
      <p className="m-0 flex flex-wrap items-baseline gap-x-2">
        <span className="text-display-md rtl:tracking-normal">{price}</span>
        {period && (
          <small className={cn("text-[13px]", featured ? "opacity-72" : "text-muted")}>{period}</small>
        )}
      </p>
      <ul className="m-0 grid flex-1 list-none content-start gap-3 p-0 text-body-sm">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            {featured ? (
              // A lime disc with a dark check: readable on the ink card in both themes (lime alone is not on the light inverse of dark mode).
              <span className="mt-0.5 grid size-(--icon-sm) shrink-0 place-items-center rounded-full bg-accent text-on-accent [&_svg]:mt-0 [&_svg]:size-3">
                <CheckIcon />
              </span>
            ) : (
              <span className="text-success-ink">
                <CheckIcon />
              </span>
            )}
            <span className="min-w-0">{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        block
        variant={featured ? "primary" : "secondary"}
        disabled={current || cta.disabled}
        loading={cta.loading}
        onClick={cta.onClick}
        render={cta.href && !current ? <a href={cta.href} /> : undefined}
        className={cn(featured && "bg-accent text-on-accent hover:bg-accent-hover")}
      >
        {label}
      </Button>
    </article>
  );
}
