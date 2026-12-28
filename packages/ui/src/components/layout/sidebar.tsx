import { Collapsible } from "@base-ui/react/collapsible";
import { useRender } from "@base-ui/react/use-render";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";
import { Avatar } from "../ui/avatar.tsx";
import { IconButton } from "../ui/icon-button.tsx";
import { Tooltip } from "../ui/tooltip.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    toggleLabel: (isCollapsed: boolean): string => (isCollapsed ? "Expand sidebar" : "Collapse sidebar"),
  },
  fa: {
    toggleLabel: (isCollapsed: boolean): string =>
      isCollapsed ? "باز کردن نوار کناری" : "جمع کردن نوار کناری",
  },
};

interface SidebarState {
  collapsed: boolean;
  /** Opens the rail back up, e.g. when a group is chosen while collapsed. */
  expand: () => void;
}

const SidebarContext = createContext<SidebarState>({ collapsed: false, expand: () => {} });
/** Depth inside a NavItem group: sub-items are shorter and mark the current page with a lighter fill. */
const NestedContext = createContext(false);

export interface SidebarProps {
  /** Brand slot (logo + name). Only its first child, the mark, stays visible when collapsed. */
  brand?: ReactNode;
  /** Icon-only rail when true. */
  collapsed?: boolean;
  /** Shows the collapse toggle; called with the next state. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Footer slot, usually a SidebarUser. */
  footer?: ReactNode;
  /** Names the navigation landmark, e.g. "Main". */
  "aria-label": string;
  /** Names the collapse toggle. Default "Collapse sidebar" / "Expand sidebar". */
  toggleLabel?: (collapsed: boolean) => string;
  children: ReactNode;
  className?: string;
}

function PanelIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="rtl:-scale-x-100"
    >
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
    </svg>
  );
}

/**
 * The panel's primary navigation, sitting directly on page-bg. Sections hold up to seven items, nested one
 * level. Collapsed, it becomes a 72px icon rail: labels move into tooltips and choosing a group opens the
 * rail again. Its width animates (one of MOTION.md's layout exceptions).
 */
export function Sidebar({
  brand,
  collapsed = false,
  onCollapsedChange,
  footer,
  "aria-label": ariaLabel,
  toggleLabel,
  children,
  className,
}: SidebarProps) {
  const texts = useText(TEXT);
  toggleLabel ??= texts.toggleLabel;
  const toggle = onCollapsedChange && (
    <IconButton
      variant="ghost"
      size="sm"
      icon={<PanelIcon />}
      aria-label={toggleLabel(collapsed)}
      aria-expanded={!collapsed}
      onClick={() => onCollapsedChange(!collapsed)}
      className="shrink-0"
    />
  );

  return (
    <SidebarContext value={{ collapsed, expand: () => onCollapsedChange?.(false) }}>
      <div
        data-collapsed={collapsed || undefined}
        className={cn(
          "flex h-full shrink-0 flex-col gap-4 overflow-hidden border-e border-sidebar-line bg-sidebar px-4 py-6 text-on-sidebar",
          "transition-[width] duration-(--duration-slow) ease-standard",
          collapsed ? "w-(--sidebar-width-collapsed) px-3" : "w-(--sidebar-width)",
          className,
        )}
      >
        {(brand || toggle) && (
          <div className={cn("flex items-center gap-2", collapsed ? "flex-col" : "justify-between")}>
            {brand && (
              <div
                className={cn(
                  "flex h-(--control-md) min-w-0 items-center gap-3 px-3 text-h4 whitespace-nowrap text-primary",
                  collapsed && "justify-center px-0 [&>*:not(:first-child)]:hidden",
                )}
              >
                {brand}
              </div>
            )}
            {toggle}
          </div>
        )}
        <nav
          aria-label={ariaLabel}
          className="-mx-1 flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto px-1"
        >
          {children}
        </nav>
        {footer}
      </div>
    </SidebarContext>
  );
}

export interface SidebarSectionProps {
  /** Overline label; hidden when collapsed. */
  label?: string;
  children: ReactNode;
}

export function SidebarSection({ label, children }: SidebarSectionProps) {
  const { collapsed } = useContext(SidebarContext);
  const id = useId();
  return (
    <div role="group" aria-labelledby={label ? id : undefined} className="flex flex-col gap-1">
      {label &&
        (collapsed ? (
          <span id={id} className="sr-only">
            {label}
          </span>
        ) : (
          <p
            id={id}
            className="px-3 py-2 text-overline whitespace-nowrap text-muted uppercase rtl:normal-case"
          >
            {label}
          </p>
        ))}
      {collapsed && label && <span aria-hidden className="mx-3 my-1 h-px bg-subtle" />}
      <ul className="flex flex-col gap-1">{children}</ul>
    </div>
  );
}

export interface NavItemProps {
  href?: string;
  icon?: ReactNode;
  label: string;
  /** Marks the current page (aria-current). */
  active?: boolean;
  /** Count or status at inline-end; hidden when collapsed. One per item. */
  badge?: ReactNode;
  disabled?: boolean;
  /** Nested NavItems; renders a collapsible group. One level only. */
  children?: ReactNode;
  /** Open the group at first render. Default: open when a child is active. */
  defaultOpen?: boolean;
  /** Your router's link, e.g. <NavLink to="/orders" />; href, classes and aria are merged in. */
  render?: ReactElement;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}

const ITEM =
  "group/nav flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-control px-3 text-start text-label whitespace-nowrap " +
  "outline-none transition-[background-color,color,scale] duration-(--duration-fast) focus-visible:shadow-focus " +
  "active:scale-(--scale-press) active:duration-(--duration-micro) [&_svg]:size-(--icon-md) [&_svg]:shrink-0 [&_svg]:stroke-[1.5]";

const ICON =
  "inline-flex text-current transition-[translate] duration-(--duration-fast) ease-expo " +
  "group-hover/nav:translate-x-[calc(var(--travel-xs)*var(--hl-dir))]";

function stateClass(active: boolean, nested: boolean, disabled: boolean) {
  if (disabled) return "pointer-events-none text-disabled";
  if (!active) return "hover:bg-sidebar-item-hover hover:text-primary";
  // One ink pill marks the section; the current sub-page gets the tile fill and weight.
  return nested ? "bg-tile font-semibold text-primary" : "bg-sidebar-item-active text-on-sidebar-item-active";
}

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ms-auto size-(--icon-sm)! transition-[rotate] duration-(--duration-base) ease-standard group-data-panel-open/nav:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const hasActiveChild = (children: ReactNode) =>
  Children.toArray(children).some((child) => isValidElement<NavItemProps>(child) && child.props.active);

/** One destination, or with children a group that expands in place. */
export function NavItem({
  href,
  icon,
  label,
  active = false,
  badge,
  disabled = false,
  children,
  defaultOpen,
  render,
  onClick,
}: NavItemProps) {
  const { collapsed, expand } = useContext(SidebarContext);
  const nested = useContext(NestedContext);
  const childActive = hasActiveChild(children);
  const [open, setOpen] = useState(defaultOpen ?? childActive);
  const rail = collapsed && !nested;
  const height = nested ? "h-9 font-normal" : "h-(--nav-item-height) font-medium";

  const body = (
    <>
      {icon && (
        <span aria-hidden className={ICON}>
          {icon}
        </span>
      )}
      {!rail && <span className="min-w-0 flex-1 truncate">{label}</span>}
      {!rail && badge}
    </>
  );

  const link = useRender({
    defaultTagName: "a",
    render,
    props: {
      href: disabled ? undefined : href,
      "aria-current": active ? "page" : undefined,
      "aria-disabled": disabled || undefined,
      "aria-label": rail ? label : undefined,
      onClick,
      className: cn(ITEM, height, stateClass(active, nested, disabled), rail && "justify-center px-0"),
      children: body,
    },
  });

  if (children) {
    const trigger = (
      <Collapsible.Trigger
        aria-label={rail ? label : undefined}
        disabled={disabled}
        onClick={(event) => {
          if (!rail) return;
          // A group can't show its items on the rail: open the sidebar and the group together.
          event.preventDefault();
          expand();
          setOpen(true);
        }}
        className={cn(
          ITEM,
          height,
          stateClass(childActive && rail, false, disabled),
          childActive && !rail && "text-primary",
          rail && "justify-center px-0",
        )}
      >
        {body}
        {!rail && <Chevron />}
      </Collapsible.Trigger>
    );
    return (
      <li>
        <Collapsible.Root open={open && !rail} onOpenChange={setOpen}>
          {rail ? (
            <Tooltip content={label} side="end" delay={0}>
              {trigger}
            </Tooltip>
          ) : (
            trigger
          )}
          <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--duration-base) ease-standard data-ending-style:h-0 data-starting-style:h-0">
            <NestedContext value>
              <ul className="ms-5.5 mt-1 flex flex-col gap-1 border-s border-default ps-3">{children}</ul>
            </NestedContext>
          </Collapsible.Panel>
        </Collapsible.Root>
      </li>
    );
  }

  return (
    <li>
      {rail ? (
        <Tooltip content={label} side="end" delay={0}>
          {link}
        </Tooltip>
      ) : (
        link
      )}
    </li>
  );
}

export interface SidebarUserProps {
  name: string;
  /** A second line: email or role. */
  detail?: string;
  src?: string;
  /** Usually opens an account DropdownMenu; pass the menu's trigger props through `render`. */
  onClick?: () => void;
  render?: ReactElement;
}

/** The user card at the bottom of the Sidebar. Collapsed, only the avatar remains. */
export function SidebarUser({ name, detail, src, onClick, render }: SidebarUserProps) {
  const { collapsed } = useContext(SidebarContext);
  return useRender({
    defaultTagName: "button",
    render,
    props: {
      type: "button",
      onClick,
      "aria-label": collapsed ? name : undefined,
      className: cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-card bg-tile px-3 py-2 text-start text-primary outline-none",
        "transition-colors duration-(--duration-fast) hover:bg-sidebar-item-hover focus-visible:shadow-focus",
        collapsed && "justify-center bg-transparent px-0",
      ),
      children: (
        <>
          <Avatar name={name} src={src} size="sm" />
          {!collapsed && (
            <span className="grid min-w-0 flex-1">
              <span className="truncate text-label">{name}</span>
              {detail && <span className="truncate text-caption text-muted">{detail}</span>}
            </span>
          )}
        </>
      ),
    },
  });
}
