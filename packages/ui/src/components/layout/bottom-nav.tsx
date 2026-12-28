import { useRender } from "@base-ui/react/use-render";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    ariaLabel: "Main",
  },
  fa: {
    ariaLabel: "اصلی",
  },
};

export interface BottomNavItem {
  href: string;
  label: string;
  icon: ReactNode;
  /** Marks the current page (aria-current). */
  active?: boolean;
  /** Unread dot on the icon. */
  dot?: boolean;
}

export interface BottomNavProps {
  /** Three to five top-level destinations; put the rest behind a "More" item. */
  items: BottomNavItem[];
  /** Your router's link for an item, e.g. (item) => <NavLink to={item.href} />. */
  renderLink?: (item: BottomNavItem) => ReactElement;
  /** Names the navigation landmark. Default "Main". */
  "aria-label"?: string;
  className?: string;
}

function BottomNavLink({
  item,
  renderLink,
}: {
  item: BottomNavItem;
  renderLink?: BottomNavProps["renderLink"];
}) {
  return useRender({
    defaultTagName: "a",
    render: renderLink?.(item),
    props: {
      href: item.href,
      "aria-current": item.active ? "page" : undefined,
      className: cn(
        "group/item relative grid min-h-(--touch-min) flex-1 content-center justify-items-center gap-0.5 rounded-control outline-none",
        "text-[11px] leading-4 font-medium transition-[color,scale] duration-(--duration-fast) focus-visible:shadow-focus",
        "active:scale-(--scale-press) active:duration-(--duration-micro)",
        item.active ? "text-primary" : "text-muted hover:text-primary",
      ),
      children: (
        <>
          <span
            className={cn(
              "relative grid h-7 w-14 place-items-center rounded-control transition-[background-color] duration-(--duration-fast)",
              "[&_svg]:size-(--icon-md)",
              item.active ? "bg-selected text-on-selected" : "group-hover/item:bg-hover",
            )}
          >
            {item.icon}
            {item.dot && (
              <span
                aria-hidden
                className="absolute inset-e-3 top-0.5 size-2 rounded-full bg-brand ring-2 ring-topbar"
              />
            )}
          </span>
          <span className="max-w-full truncate px-1">{item.label}</span>
        </>
      ),
    },
  });
}

/**
 * The mobile tab bar: three to five destinations, each an icon over a label. The current one gets the ink
 * pill behind its icon. AppShell shows it below bp-sm; the Sidebar drawer still carries everything else.
 */
export function BottomNav({ items, renderLink, "aria-label": ariaLabel, className }: BottomNavProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "box-content flex h-(--bottomnav-height) items-stretch gap-1 border-t border-topbar-line bg-topbar px-2 pb-[env(safe-area-inset-bottom)]",
        className,
      )}
    >
      {items.map((item) => (
        <BottomNavLink key={item.href} item={item} renderLink={renderLink} />
      ))}
    </nav>
  );
}
