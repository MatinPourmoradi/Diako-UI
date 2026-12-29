import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { EmptyState } from "./empty-state.tsx";
import { popupMotion } from "./select.tsx";
import { Tab, TabList, Tabs } from "./tabs.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    unreadLabel: "Unread",
    title: "Notifications",
    markAllLabel: "Mark all read",
    footerLabel: "View all notifications",
    emptyTitle: "You're all caught up",
  },
  fa: {
    unreadLabel: "خوانده‌نشده",
    title: "اعلان‌ها",
    markAllLabel: "همه خوانده شد",
    footerLabel: "دیدن همهٔ اعلان‌ها",
    emptyTitle: "همه را دیده‌اید",
  },
};

type Tone = "neutral" | "brand" | "danger";

export interface NotificationItemProps {
  icon?: ReactNode;
  tone?: Tone;
  /** Already formatted, e.g. formatRelative or "2 min ago", in the locale's digits. */
  time: string;
  read: boolean;
  /** A link to the details; otherwise it is a button when onClick is set, and plain text without either. */
  href?: string;
  onClick?: () => void;
  /** Read out for an unread item. Default "Unread". */
  unreadLabel?: string;
  /** Two lines at most; details live on the linked page. */
  children: ReactNode;
}

const TONE: Record<Tone, string> = {
  neutral: "bg-tile-quiet text-secondary",
  brand: "bg-brand-subtle text-brand",
  danger: "bg-danger-subtle text-danger",
};

/** One row: icon disc at inline-start, text and time, the unread dot at inline-end. */
export function NotificationItem({
  icon,
  tone = "neutral",
  time,
  read,
  href,
  onClick,
  unreadLabel,
  children,
}: NotificationItemProps) {
  const texts = useText(TEXT);
  unreadLabel ??= texts.unreadLabel;
  const className = cn(
    "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] gap-3 px-4 py-3 text-start text-body-sm outline-none",
    (href || onClick) &&
      // Muted text is too pale on the hover colour.
      "hover:bg-hover hover:[--text-muted:var(--text-secondary)] focus-visible:bg-hover focus-visible:shadow-[inset_0_0_0_2px_var(--brand)] focus-visible:[--text-muted:var(--text-secondary)]",
    read ? "text-secondary" : "text-primary",
  );
  const body = (
    <>
      <span
        aria-hidden
        className={cn("grid size-9 place-items-center rounded-full [&_svg]:size-(--icon-sm)", TONE[tone])}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="line-clamp-2">{children}</span>
        <span className="mt-0.5 block text-caption text-muted">{time}</span>
      </span>
      <span aria-hidden className={cn("mt-1.5 size-2 rounded-full bg-brand", read && "invisible")} />
      {!read && <span className="sr-only">{unreadLabel}</span>}
    </>
  );

  return (
    <li className="border-t border-subtle first:border-t-0">
      {href ? (
        <a href={href} onClick={onClick} className={className}>
          {body}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={className}>
          {body}
        </button>
      ) : (
        <div className={className}>{body}</div>
      )}
    </li>
  );
}

export interface NotificationPanelItem extends Omit<NotificationItemProps, "children" | "onClick"> {
  id: string;
  content: ReactNode;
}

export interface NotificationPanelProps {
  /** Already filtered by the current tab. */
  items: NotificationPanelItem[];
  /** e.g. All · Unread · Mentions. */
  tabs?: { value: string; label: string; badge?: ReactNode }[];
  tab?: string;
  onTabChange?: (tab: string) => void;
  onItemClick?: (id: string) => void;
  /** Shows the "Mark all read" button. */
  onMarkAllRead?: () => void;
  /** The full list; shown as a link in the footer. */
  footerHref?: string;
  /**
   * The Topbar bell. With it, the panel opens in a popover (380px); without it, the panel renders inline for
   * a Drawer or a page on mobile. Give the bell an aria-label with the unread count.
   */
  trigger?: ReactElement;
  /** Default "Notifications". */
  title?: string;
  /** Default "Mark all read". */
  markAllLabel?: string;
  /** Default "View all notifications". */
  footerLabel?: string;
  /** Default "You're all caught up". */
  emptyTitle?: string;
  /** Read out for each unread item. Default "Unread". */
  unreadLabel?: string;
}

/** The inbox that opens from the Topbar bell: tabs, unread items and a link to the full list. */
export function NotificationPanel({
  items,
  tabs,
  tab,
  onTabChange,
  onItemClick,
  onMarkAllRead,
  footerHref,
  trigger,
  title,
  markAllLabel,
  footerLabel,
  emptyTitle,
  unreadLabel,
}: NotificationPanelProps) {
  const texts = useText(TEXT);
  title ??= texts.title;
  markAllLabel ??= texts.markAllLabel;
  footerLabel ??= texts.footerLabel;
  emptyTitle ??= texts.emptyTitle;
  const container = useOverlayContainer();
  const heading = trigger ? (
    <BasePopover.Title className="text-h4 text-primary">{title}</BasePopover.Title>
  ) : (
    <h2 className="text-h4 text-primary">{title}</h2>
  );

  const panel = (
    <>
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
        {heading}
        {onMarkAllRead && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="rounded-control px-1 text-label-sm text-brand-ink outline-none hover:underline focus-visible:shadow-focus"
          >
            {markAllLabel}
          </button>
        )}
      </div>
      {tabs && (
        <Tabs value={tab} onValueChange={onTabChange}>
          <TabList aria-label={title} className="px-4">
            {tabs.map((item) => (
              <Tab key={item.value} value={item.value} badge={item.badge}>
                {item.label}
              </Tab>
            ))}
          </TabList>
        </Tabs>
      )}
      {items.length > 0 ? (
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {items.map(({ id, content, ...item }) => (
            <NotificationItem
              key={id}
              unreadLabel={unreadLabel}
              {...item}
              onClick={onItemClick && (() => onItemClick(id))}
            >
              {content}
            </NotificationItem>
          ))}
        </ul>
      ) : (
        <EmptyState title={emptyTitle} className="py-8" />
      )}
      {footerHref && (
        <div className="border-t border-subtle p-2">
          <a
            href={footerHref}
            className="flex h-9 items-center justify-center rounded-control text-label-sm text-primary outline-none hover:bg-hover focus-visible:shadow-focus"
          >
            {footerLabel}
          </a>
        </div>
      )}
    </>
  );

  const surface = "flex flex-col overflow-hidden bg-menu text-primary";

  if (!trigger)
    return (
      <section aria-label={title} className={cn(surface, "w-full")}>
        {panel}
      </section>
    );

  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          collisionPadding={16}
          className="z-(--z-dropdown) outline-none"
        >
          <BasePopover.Popup
            className={cn(
              surface,
              "max-h-[min(36rem,var(--available-height))] w-95 max-w-[calc(100vw-2rem)] rounded-popover border border-menu-line shadow-popover outline-none",
              popupMotion,
            )}
          >
            {panel}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
