import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface TopbarProps {
  /** inline-start slot: sidebar toggle, search or breadcrumb. */
  start?: ReactNode;
  /** inline-end slot: context switcher, icon buttons, avatar. At most five controls. */
  end?: ReactNode;
  /** Stick to the top of the scrolling content. Default true. */
  sticky?: boolean;
  /**
   * While sticky, content scrolling under the bar fades into the page colour behind it (solid at the top of
   * the viewport, clear at the bar's bottom edge). Default true.
   */
  scrim?: boolean;
  /** Names the landmark when a page has more than one header. */
  "aria-label"?: string;
  className?: string;
}

/**
 * The bar above the content: a quiet tile for global tools only (page actions belong in PageHeader).
 * Soft fields and soft buttons on it take bg-raised, and unread dots get a halo of the bar's colour.
 */
export function Topbar({
  start,
  end,
  sticky = true,
  scrim = true,
  "aria-label": ariaLabel,
  className,
}: TopbarProps) {
  return (
    <header
      aria-label={ariaLabel}
      className={cn(
        "relative shrink-0",
        sticky && "sticky top-0 z-(--z-sticky)",
        // The scrim sits behind the bar and reaches up through the content column's top padding and out to
        // its side gutters, so content scrolling under the bar fades out instead of cutting off.
        sticky &&
          scrim &&
          "before:pointer-events-none before:absolute before:-inset-x-(--gap-bento) before:-top-(--gap-bento) before:bottom-0 before:-z-1 before:bg-linear-to-b before:from-(--topbar-scrim,var(--color-page)) before:from-35% before:to-transparent",
      )}
    >
      <div
        className={cn(
          "flex h-(--topbar-height) items-center gap-3 rounded-tile border border-topbar-line bg-topbar px-(--pad-tile)",
          "[--button-soft-bg:var(--bg-raised)] [--field-bg-soft:var(--bg-raised)] [--icon-button-dot-halo:var(--topbar-bg)]",
          className,
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">{start}</div>
        {end && <div className="flex shrink-0 items-center gap-2">{end}</div>}
      </div>
    </header>
  );
}

export interface ContextSwitcherProps extends Omit<ComponentProps<"button">, "children"> {
  /** The workspace or product mark, shown in a small disc. */
  icon?: ReactNode;
  label: string;
}

/**
 * The workspace / product switcher pill. Pass it as a DropdownMenu trigger: it forwards props and ref, and
 * its chevron turns while the menu is open.
 */
export function ContextSwitcher({ icon, label, className, ...props }: ContextSwitcherProps) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "group/context inline-flex h-(--control-md) shrink-0 cursor-pointer items-center gap-2.5 rounded-control bg-raised ps-1 pe-3",
        "text-label-sm whitespace-nowrap text-primary outline-none transition-[background-color,scale] duration-(--duration-fast)",
        "hover:bg-hover focus-visible:shadow-focus active:scale-(--scale-press) data-popup-open:bg-hover",
        !icon && "ps-4",
        className,
      )}
    >
      {icon && (
        <span
          aria-hidden
          className="grid size-8 place-items-center rounded-[max(0px,calc(var(--radius-control)-0.25rem))] bg-sunken [&_svg]:size-(--icon-sm)"
        >
          {icon}
        </span>
      )}
      <span className="max-w-40 truncate">{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-(--icon-sm) text-muted transition-[rotate] duration-(--duration-base) ease-standard group-data-popup-open/context:rotate-180"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}
