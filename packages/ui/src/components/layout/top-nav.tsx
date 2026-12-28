import { useRender } from "@base-ui/react/use-render";
import { useState, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Drawer } from "../ui/drawer.tsx";
import { IconButton } from "../ui/icon-button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    ariaLabel: "Main",
    menuLabel: "Menu",
  },
  fa: {
    ariaLabel: "اصلی",
    menuLabel: "منو",
  },
};

export interface TopNavItem {
  href: string;
  label: string;
  active?: boolean;
}

export interface TopNavProps {
  /** Logo and name at inline-start. */
  brand?: ReactNode;
  /** Seven or fewer top-level sections; use a Sidebar when they nest or exceed seven. */
  items: TopNavItem[];
  /** Account tools at inline-end: ContextSwitcher, icon buttons, avatar. */
  end?: ReactNode;
  /** Links centred (default) or right after the brand. */
  align?: "center" | "start";
  /** Your router's link for an item, e.g. (item) => <NavLink to={item.href} />. */
  renderLink?: (item: TopNavItem) => ReactElement;
  /** Names the link list. Default "Main". */
  "aria-label"?: string;
  /** Names the menu button and drawer shown below bp-lg. Default "Menu". */
  menuLabel?: string;
  className?: string;
}

function TopNavLink({
  item,
  renderLink,
  stacked,
  onNavigate,
}: {
  item: TopNavItem;
  renderLink?: TopNavProps["renderLink"];
  stacked?: boolean;
  onNavigate?: () => void;
}) {
  return useRender({
    defaultTagName: "a",
    render: renderLink?.(item),
    props: {
      href: item.href,
      "aria-current": item.active ? "page" : undefined,
      onClick: onNavigate,
      className: cn(
        "inline-flex h-(--control-md) shrink-0 items-center rounded-control px-4 text-label whitespace-nowrap outline-none",
        "transition-[background-color,color,scale] duration-(--duration-fast) focus-visible:shadow-focus",
        "active:scale-(--scale-press) active:duration-(--duration-micro)",
        item.active ? "bg-selected text-on-selected" : "text-secondary hover:bg-hover hover:text-primary",
        stacked && "w-full",
      ),
      children: item.label,
    },
  });
}

function MenuIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/**
 * Horizontal main navigation for panels without a Sidebar: brand, ink-pill links and account tools in one
 * 72px quiet tile. Below bp-lg the links move into a Drawer opened from the menu button.
 */
export function TopNav({
  brand,
  items,
  end,
  align = "center",
  renderLink,
  "aria-label": ariaLabel,
  menuLabel,
  className,
}: TopNavProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  menuLabel ??= texts.menuLabel;
  const [open, setOpen] = useState(false);
  return (
    <header
      className={cn(
        "flex h-(--topnav-height) shrink-0 items-center gap-6 rounded-tile border border-topbar-line bg-topbar px-(--pad-tile)",
        "[--button-soft-bg:var(--bg-raised)] [--field-bg-soft:var(--bg-raised)] [--icon-button-dot-halo:var(--topbar-bg)]",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-2">
        <IconButton
          variant="ghost"
          icon={<MenuIcon />}
          aria-label={menuLabel}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="lg:hidden"
        />
        {brand && (
          <div className="flex items-center gap-3 text-h4 whitespace-nowrap text-primary">{brand}</div>
        )}
      </div>
      <nav
        aria-label={ariaLabel}
        className={cn(
          "hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto lg:flex",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        {items.map((item) => (
          <TopNavLink key={`${item.href} ${item.label}`} item={item} renderLink={renderLink} />
        ))}
      </nav>
      {end && <div className="ms-auto flex shrink-0 items-center gap-2 lg:ms-0">{end}</div>}
      <Drawer open={open} onOpenChange={setOpen} side="start" title={menuLabel}>
        <nav aria-label={ariaLabel} className="flex flex-col gap-1">
          {items.map((item) => (
            <TopNavLink
              key={`${item.href} ${item.label}`}
              item={item}
              renderLink={renderLink}
              stacked
              onNavigate={() => setOpen(false)}
            />
          ))}
        </nav>
      </Drawer>
    </header>
  );
}
