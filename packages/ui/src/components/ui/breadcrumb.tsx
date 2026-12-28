import { useRender } from "@base-ui/react/use-render";
import { Fragment, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";
import { formatNumber } from "../../lib/format.ts";

const TEXT = {
  en: {
    ariaLabel: "Breadcrumb",
    expandLabel: (hidden: number) => `Show ${hidden} more`,
  },
  fa: {
    ariaLabel: "مسیر صفحه",
    expandLabel: (hidden: number) => `نمایش ${formatNumber(hidden, "fa")} مورد دیگر`,
  },
};

export interface BreadcrumbItem {
  label: string;
  href?: string;
  /** Icon before the label, e.g. a home icon on the first item. */
  icon?: ReactNode;
}

function CrumbText({ item }: { item: BreadcrumbItem }) {
  return item.icon ? (
    <span className="inline-flex items-center gap-1.5 [&_svg]:size-(--icon-sm) [&_svg]:stroke-[1.5]">
      <span aria-hidden className="inline-flex">
        {item.icon}
      </span>
      {item.label}
    </span>
  ) : (
    item.label
  );
}

export interface BreadcrumbProps {
  /** From the panel root to the current page; the last item is the current page. */
  items: BreadcrumbItem[];
  /** Beyond this many items the middle collapses behind "…". Default 4. */
  maxItems?: number;
  /** Renders a link through your router, e.g. (item) => <RouterLink to={item.href} />. */
  renderLink?: (item: BreadcrumbItem) => ReactElement;
  "aria-label"?: string;
  /** Spoken for the "…" button, e.g. (n) => `Show ${n} more`. */
  expandLabel?: (hidden: number) => string;
  className?: string;
}

const LINK =
  "rounded-check text-secondary underline-offset-3 transition-colors duration-(--duration-fast) " +
  "hover:text-primary hover:underline focus-visible:shadow-focus focus-visible:outline-none";

function Separator() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-(--icon-sm) shrink-0 text-muted rtl:-scale-x-100"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function CrumbLink({
  item,
  renderLink,
}: {
  item: BreadcrumbItem;
  renderLink?: BreadcrumbProps["renderLink"];
}) {
  return useRender({
    defaultTagName: "a",
    render: renderLink?.(item),
    props: { href: item.href, className: LINK, children: <CrumbText item={item} /> },
  });
}

/** The path from the panel root to the current page, for pages three or more levels deep. */
export function Breadcrumb({
  items,
  maxItems = 4,
  renderLink,
  "aria-label": ariaLabel,
  expandLabel,
  className,
}: BreadcrumbProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  expandLabel ??= texts.expandLabel;
  const [expanded, setExpanded] = useState(false);
  const tailCount = Math.max(1, maxItems - 2);
  const hidden = items.length - 1 - tailCount;
  const collapse = !expanded && items.length > maxItems && hidden > 0;
  const shown: (BreadcrumbItem | "gap")[] = collapse
    ? [...items.slice(0, 1), "gap", ...items.slice(-tailCount)]
    : items;

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-body-sm">
        {shown.map((item, index) => {
          const last = index === shown.length - 1;
          return (
            <Fragment key={item === "gap" ? "gap" : `${item.label}-${index}`}>
              <li className="inline-flex items-center">
                {item === "gap" ? (
                  <button
                    type="button"
                    aria-label={expandLabel(hidden)}
                    onClick={() => setExpanded(true)}
                    className={cn(LINK, "px-1 tracking-widest")}
                  >
                    …
                  </button>
                ) : last ? (
                  <span aria-current="page" className="font-medium text-primary">
                    <CrumbText item={item} />
                  </span>
                ) : item.href ? (
                  <CrumbLink item={item} renderLink={renderLink} />
                ) : (
                  <span className="text-secondary">
                    <CrumbText item={item} />
                  </span>
                )}
              </li>
              {!last && (
                <li aria-hidden className="inline-flex">
                  <Separator />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
