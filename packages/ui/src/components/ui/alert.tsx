import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { DismissCollapse, useDismissCollapse } from "./dismiss-collapse.tsx";
import { IconButton } from "./icon-button.tsx";
import { CloseIcon, STATUS_ICON, type StatusTone } from "./status-icons.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    dismissLabel: "Dismiss",
  },
  fa: {
    dismissLabel: "بستن",
  },
};

export interface AlertProps {
  tone?: StatusTone;
  title: string;
  children?: ReactNode;
  /** Buttons or links under the text. */
  actions?: ReactNode;
  /** Shows a close button; called once the alert has faded and collapsed. */
  onDismiss?: () => void;
  dismissLabel?: string;
  /** soft (default): a tint · outline: a hairline in the tone on the surface · solid: filled, for the one
   * message that must not be missed. */
  variant?: "soft" | "outline" | "solid";
  /** Replaces the tone's icon; false hides it. */
  icon?: ReactNode | false;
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

const OUTLINE: Record<StatusTone, string> = {
  neutral: "border-default",
  brand: "border-brand",
  info: "border-info",
  success: "border-success",
  warning: "border-warning",
  danger: "border-danger",
};

const SOLID: Record<StatusTone, string> = {
  neutral: "bg-inverse text-on-inverse",
  brand: "bg-brand text-on-brand",
  info: "bg-info text-on-info",
  success: "bg-success text-on-success",
  warning: "bg-warning text-on-warning",
  danger: "bg-danger text-on-danger",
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
  dismissLabel,
  variant = "soft",
  icon,
  className,
}: AlertProps) {
  const texts = useText(TEXT);
  dismissLabel ??= texts.dismissLabel;
  const solid = variant === "solid";
  const collapse = useDismissCollapse(onDismiss);
  const Icon = STATUS_ICON[tone];
  return (
    <DismissCollapse {...collapse}>
      <div
        role={tone === "danger" ? "alert" : "status"}
        className={cn(
          "flex items-start gap-3 rounded-box p-4",
          variant === "soft" && TONE[tone].ground,
          variant === "outline" && ["border bg-surface", OUTLINE[tone]],
          solid && SOLID[tone],
          className,
        )}
      >
        {icon !== false && (
          <span
            aria-hidden
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]",
              solid ? "bg-current/15 text-current" : ["bg-raised", TONE[tone].icon],
            )}
          >
            {icon ?? <Icon className="size-(--icon-md)" />}
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
          <p className={cn("text-label", !solid && "text-primary")}>{title}</p>
          {children && <div className={cn("text-body-sm", !solid && "text-secondary")}>{children}</div>}
          {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
        </div>
        {onDismiss && (
          <IconButton
            variant="ghost"
            size="sm"
            icon={<CloseIcon />}
            aria-label={dismissLabel}
            onClick={collapse.dismiss}
            className={cn("-me-1 -mt-1", solid && "text-current hover:bg-current/15")}
          />
        )}
      </div>
    </DismissCollapse>
  );
}
