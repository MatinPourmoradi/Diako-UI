import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { createContext, use, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface AccordionItemProps {
  value: string;
  title: ReactNode;
  /** A muted second line under the title. */
  subtitle?: ReactNode;
  /** Icon or avatar at inline-start of the header. */
  icon?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export interface AccordionProps {
  /** single: opening one closes the other; multiple: any number open. */
  type?: "single" | "multiple";
  /** line: hairline list; card: each item boxed. */
  variant?: "line" | "card";
  /** Shorthand for AccordionItem children. */
  items?: (Omit<AccordionItemProps, "value" | "children"> & { id: string; content: ReactNode })[];
  /** Values (item value or id) open on first render. */
  defaultOpen?: string[];
  /** Controlled open values. */
  value?: string[];
  onValueChange?: (value: string[]) => void;
  /** Heading level that wraps each trigger, to fit the page outline. Default 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
  className?: string;
}

const AccordionContext = createContext<{ card: boolean; level: number }>({ card: false, level: 3 });

/**
 * Stacked headings that expand to show their content (Base UI Accordion: buttons with aria-expanded inside
 * real headings). The panel height animates; under reduced motion it opens at once. Don't hide content
 * people need on every visit.
 */
export function Accordion({
  type = "single",
  variant = "line",
  items,
  defaultOpen,
  value,
  onValueChange,
  headingLevel = 3,
  children,
  className,
}: AccordionProps) {
  const card = variant === "card";
  return (
    <AccordionContext value={{ card, level: headingLevel }}>
      <BaseAccordion.Root
        multiple={type === "multiple"}
        defaultValue={defaultOpen}
        value={value}
        onValueChange={onValueChange ? (next) => onValueChange(next as string[]) : undefined}
        className={cn("grid", card ? "gap-2" : "border-y border-subtle", className)}
      >
        {items?.map(({ id, content, ...item }) => (
          <AccordionItem key={id} value={id} {...item}>
            {content}
          </AccordionItem>
        ))}
        {children}
      </BaseAccordion.Root>
    </AccordionContext>
  );
}

/** One heading and its panel. */
export function AccordionItem({
  value,
  title,
  subtitle,
  icon,
  disabled = false,
  children,
  className,
}: AccordionItemProps) {
  const { card, level } = use(AccordionContext);
  const Heading = `h${level}` as "h3";
  return (
    <BaseAccordion.Item
      value={value}
      disabled={disabled}
      className={cn(
        card
          ? "nests rounded-card border border-card-line bg-card px-(--pad-card-compact) [--corner:var(--radius-card)] [--inset:var(--pad-card-compact)]"
          : "border-subtle not-first:border-t",
        className,
      )}
    >
      <BaseAccordion.Header render={<Heading />} className="m-0">
        <BaseAccordion.Trigger
          className={cn(
            "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-item py-4 text-start",
            "text-[15px] leading-[22px] font-medium text-primary transition-colors duration-(--duration-fast)",
            "outline-none hover:text-brand-ink focus-visible:shadow-focus",
            "data-disabled:cursor-not-allowed data-disabled:opacity-(--opacity-disabled) data-disabled:hover:text-primary",
          )}
        >
          <span className="flex min-w-0 items-center gap-3">
            {icon && (
              <span
                aria-hidden
                className="inline-flex shrink-0 text-secondary [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]"
              >
                {icon}
              </span>
            )}
            <span className="flex min-w-0 flex-col">
              {title}
              {subtitle && <span className="text-body-sm font-normal text-muted">{subtitle}</span>}
            </span>
          </span>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-(--icon-md) shrink-0 text-muted transition-transform duration-(--duration-base) ease-standard group-data-panel-open:rotate-180 motion-reduce:transition-none"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel
        className={cn(
          "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--duration-base) ease-standard",
          "data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
        )}
      >
        <div className="max-w-[68ch] pb-5 text-body-sm text-secondary">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}
