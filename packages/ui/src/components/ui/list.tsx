import { createContext, use, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface ListProps {
  /** plain: hairline rows; card: rows boxed in a card. */
  variant?: "plain" | "card";
  /** Rows highlight on hover (set automatically for rows with href or onClick). */
  interactive?: boolean;
  /** Name the list when there is no visible heading for it. */
  "aria-label"?: string;
  children: ReactNode;
  className?: string;
}

export interface ListItemProps {
  /** Avatar, icon or Checkbox at inline-start. */
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Meta or one action at inline-end. Not interactive when the row is a link or button. */
  end?: ReactNode;
  /** Makes the whole row one link, ending with a chevron. */
  href?: string;
  /** Makes the whole row one button. */
  onClick?: () => void;
  selected?: boolean;
  className?: string;
}

const ListContext = createContext({ card: false, interactive: false });

/**
 * Rows of leading visual, title, description and trailing meta, as a real ul. For more than three columns of
 * data per row use a Table; while loading render Skeleton rows, when empty an EmptyState.
 */
export function List({
  variant = "plain",
  interactive = false,
  "aria-label": ariaLabel,
  children,
  className,
}: ListProps) {
  const card = variant === "card";
  return (
    <ListContext value={{ card, interactive }}>
      <ul
        aria-label={ariaLabel}
        className={cn(
          // In a taller box (a stretched Card) the rows spread out instead of leaving a gap below.
          "m-0 grid flex-1 list-none content-between p-0",
          card && "overflow-hidden rounded-card border border-card-line bg-card",
          className,
        )}
      >
        {children}
      </ul>
    </ListContext>
  );
}

const ChevronIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-(--icon-sm) shrink-0 text-muted rtl:-scale-x-100"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/** One row of a List. With href it is one link, with onClick one button: never nest another control inside. */
export function ListItem({
  leading,
  title,
  description,
  end,
  href,
  onClick,
  selected = false,
  className,
}: ListItemProps) {
  const { card, interactive } = use(ListContext);
  const action = href !== undefined || onClick !== undefined;
  const row = cn(
    "flex min-h-(--row-height) w-full items-center gap-3 py-2 text-start text-primary no-underline",
    card ? "px-(--pad-card-compact)" : "px-3",
    (interactive || action) &&
      "transition-colors duration-(--duration-fast) hover:bg-table-row-hover hover:[--text-muted:var(--text-secondary)]",
    action && "cursor-pointer outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--field-border-focus)]",
    selected && "bg-table-row-selected hover:bg-table-row-selected",
    className,
  );
  const content = (
    <>
      {leading && <span className="inline-flex shrink-0">{leading}</span>}
      <span className="grid min-w-0 flex-1 text-body-sm">
        <span className="truncate font-medium">{title}</span>
        {description && <span className="truncate text-[13px] text-muted">{description}</span>}
      </span>
      {end && (
        <span className="flex shrink-0 items-center gap-2 text-[13px] whitespace-nowrap text-secondary">
          {end}
        </span>
      )}
      {href !== undefined && <ChevronIcon />}
    </>
  );

  return (
    <li className="border-t border-table-line first:border-t-0">
      {href !== undefined ? (
        <a href={href} onClick={onClick} aria-current={selected ? "page" : undefined} className={row}>
          {content}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} aria-pressed={selected || undefined} className={row}>
          {content}
        </button>
      ) : (
        <div data-selected={selected || undefined} className={row}>
          {content}
        </div>
      )}
    </li>
  );
}
