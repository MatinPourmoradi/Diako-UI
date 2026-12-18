import { useRender } from "@base-ui/react/use-render";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface SideTabsItem {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  href?: string;
  /** Your router's link, e.g. <NavLink to="/settings/billing" />; href, classes and aria are merged in. */
  render?: ReactElement;
}

export interface SideTabsProps {
  /** 4–12 sections. Fewer than four: use Tabs. */
  items: SideTabsItem[];
  /** The current section. */
  value: string;
  /** For in-page sections without URLs: items become buttons. */
  onValueChange?: (value: string) => void;
  /** "Settings". */
  "aria-label": string;
  /** Stay in view while the content scrolls. Default true (from 768px). */
  sticky?: boolean;
  className?: string;
}

function SideTab({
  item,
  current,
  onSelect,
}: {
  item: SideTabsItem;
  current: boolean;
  onSelect?: (value: string) => void;
}) {
  const link = item.href !== undefined || item.render !== undefined;
  return useRender({
    defaultTagName: link ? "a" : "button",
    render: item.render,
    props: {
      ...(link ? { href: item.disabled ? undefined : item.href } : { type: "button" as const }),
      "aria-current": current ? "page" : undefined,
      "aria-disabled": item.disabled || undefined,
      onClick: item.disabled ? undefined : () => onSelect?.(item.value),
      className: cn(
        "flex h-(--menu-item-height) w-full min-w-0 max-md:w-auto cursor-pointer items-center gap-3 rounded-control px-3 text-start text-body-sm no-underline outline-none",
        "transition-colors duration-(--duration-fast) focus-visible:shadow-focus",
        current ? "bg-sunken font-semibold text-primary" : "text-secondary hover:bg-hover hover:text-primary",
        item.disabled && "pointer-events-none opacity-(--opacity-disabled)",
      ),
      children: (
        <>
          {item.icon && (
            <span aria-hidden className="inline-flex shrink-0 [&_svg]:size-(--icon-md)">
              {item.icon}
            </span>
          )}
          <span className="min-w-0 truncate">{item.label}</span>
        </>
      ),
    },
  });
}

/**
 * A vertical list of a page's sections: the secondary navigation of settings and detail pages. Quieter than
 * the Sidebar on purpose (a sunken band, never the ink pill). Below 768px it scrolls sideways as a row.
 */
export function SideTabs({
  items,
  value,
  onValueChange,
  "aria-label": ariaLabel,
  sticky = true,
  className,
}: SideTabsProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("min-w-0 md:w-55", sticky && "md:sticky md:top-8", className)}>
      <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 max-md:pb-1 md:grid md:overflow-visible">
        {items.map((item) => (
          <li key={item.value} className="shrink-0 md:shrink">
            <SideTab item={item} current={item.value === value} onSelect={onValueChange} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
