import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { DismissCollapse, useDismissCollapse } from "./dismiss-collapse.tsx";
import { IconButton } from "./icon-button.tsx";
import { CloseIcon, STATUS_ICON, type StatusTone } from "./status-icons.tsx";

export interface AlertProps {
  tone?: StatusTone;
  title: string;
  children?: ReactNode;
  /** Buttons or links under the text. */
  actions?: ReactNode;
  /** Shows a close button; called once the alert has faded and collapsed. */
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
}

/** Ground and icon colour per tone: a tint with the tone's text colour in a raised disc. */
const TONE: Record<StatusTone, { ground: string; icon: string }> = {
  neutral: { ground: "bg-sunken", icon: "text-secondary" },
  brand: { ground: "bg-brand-subtle", icon: "text-brand-ink" },
  info: { ground: "bg-info-subtle", icon: "text-info-ink" },
  success: { ground: "bg-success-subtle", icon: "text-success-ink" },
  warning: { ground: "bg-warning-subtle", icon: "text-warning-ink" },
  danger: { ground: "bg-danger-subtle", icon: "text-danger-ink" },
};

/**
 * An inline message that stays visible: a failed sync, a pending approval, a policy notice. Errors are
 * announced (role="alert"); everything else is a polite status. Each tone has its own icon.
 */
export function Alert({
  tone = "neutral",
  title,
  children,
  actions,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
}: AlertProps) {
  const collapse = useDismissCollapse(onDismiss);
  const Icon = STATUS_ICON[tone];
  return (
    <DismissCollapse {...collapse}>
      <div
        role={tone === "danger" ? "alert" : "status"}
        className={cn("flex items-start gap-3 rounded-popover p-4", TONE[tone].ground, className)}
      >
        <span
          aria-hidden
          className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-raised", TONE[tone].icon)}
        >
          <Icon className="size-(--icon-md)" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
          <p className="text-label text-primary">{title}</p>
          {children && <div className="text-body-sm text-secondary">{children}</div>}
          {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
        </div>
        {onDismiss && (
          <IconButton
            variant="ghost"
            size="sm"
            icon={<CloseIcon />}
            aria-label={dismissLabel}
            onClick={collapse.dismiss}
            className="-me-1 -mt-1"
          />
        )}
      </div>
    </DismissCollapse>
  );
}
