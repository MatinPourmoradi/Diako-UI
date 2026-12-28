import { useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { DismissCollapse, useDismissCollapse } from "./dismiss-collapse.tsx";
import { IconButton } from "./icon-button.tsx";
import { CloseIcon } from "./status-icons.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    dismissLabel: "Dismiss",
  },
  fa: {
    dismissLabel: "بستن",
  },
};

export interface BannerProps {
  tone?: "ink" | "brand" | "accent" | "warning" | "danger";
  icon?: ReactNode;
  /** Rounded, inside the content column, instead of full width above the shell. */
  inset?: boolean;
  /** Shows a close button; called once the banner has faded and collapsed. */
  onDismiss?: () => void;
  /** Remembers the dismissal in localStorage under this key, so the banner stays gone. */
  dismissKey?: string;
  dismissLabel?: string;
  /** "alert" for outages; "status" (default) for announcements. */
  role?: "status" | "alert";
  children: ReactNode;
  className?: string;
}

const TONE = {
  ink: "bg-inverse text-on-inverse",
  brand: "bg-brand text-on-brand",
  accent: "bg-accent text-on-accent",
  warning: "bg-warning text-on-warning",
  danger: "bg-danger text-on-danger",
} as const;

const STORAGE_PREFIX = "diako-banner-dismissed:";

function wasDismissed(key: string | undefined) {
  if (!key) return false;
  try {
    return localStorage.getItem(STORAGE_PREFIX + key) === "1";
  } catch {
    return false;
  }
}

/** Dismissals are only read, never watched: another tab closing its banner does not close this one. */
const neverChanges = () => () => {};

/** A product-wide strip above the shell: maintenance, trial ending, degraded service. One at a time. */
export function Banner({
  tone = "ink",
  icon,
  inset = false,
  onDismiss,
  dismissKey,
  dismissLabel,
  role = "status",
  children,
  className,
}: BannerProps) {
  const texts = useText(TEXT);
  dismissLabel ??= texts.dismissLabel;
  // The server cannot see localStorage, so the first render matches its HTML and this hides right after.
  const dismissedBefore = useSyncExternalStore(
    neverChanges,
    () => wasDismissed(dismissKey),
    () => false,
  );
  const [hidden, setHidden] = useState(false);
  const collapse = useDismissCollapse(() => {
    if (dismissKey) {
      try {
        localStorage.setItem(STORAGE_PREFIX + dismissKey, "1");
      } catch {
        // Storage can be blocked; the banner then returns on the next visit.
      }
    }
    setHidden(true);
    onDismiss?.();
  });
  if (hidden || dismissedBefore) return null;

  const dismissible = Boolean(onDismiss || dismissKey);
  return (
    <DismissCollapse {...collapse}>
      <div
        role={role}
        className={cn(
          "flex items-center gap-3 py-2 text-body-sm [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-3",
          inset ? "rounded-box px-4" : "px-(--pad-page-x)",
          TONE[tone],
          className,
        )}
      >
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-center">
          {icon && (
            <span aria-hidden className="inline-flex shrink-0 [&_svg]:size-(--icon-sm) [&_svg]:stroke-[1.5]">
              {icon}
            </span>
          )}
          <span>{children}</span>
        </div>
        {dismissible && (
          <IconButton
            variant="ghost"
            size="sm"
            icon={<CloseIcon />}
            aria-label={dismissLabel}
            onClick={collapse.dismiss}
            className="text-current hover:bg-current/15"
          />
        )}
      </div>
    </DismissCollapse>
  );
}
