import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

type StatusTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export interface StatusDotProps extends ComponentProps<"span"> {
  tone?: StatusTone;
  /** A live state (e.g. streaming, online now): the dot pulses until `pulse` turns off. */
  pulse?: boolean;
  /** The status in words; the dot alone never carries meaning. */
  children: ReactNode;
}

const DOT_TONE: Record<StatusTone, string> = {
  neutral: "bg-strong",
  brand: "bg-brand",
  success: "bg-chart-positive",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

/** The quietest way to show state: an 8px dot and a word, for dense tables and lists. */
export function StatusDot({
  tone = "neutral",
  pulse = false,
  className,
  children,
  ...props
}: StatusDotProps) {
  return (
    <span {...props} className={cn("inline-flex items-center gap-2 text-body text-primary", className)}>
      <span
        aria-hidden
        data-live={pulse || undefined}
        className={cn(
          "relative size-2 shrink-0 rounded-full",
          DOT_TONE[tone],
          // Allowed loop (MOTION.md rule 8): runs only while data-live is set; transform and opacity only.
          "data-live:after:absolute data-live:after:inset-0 data-live:after:animate-live-pulse",
          "data-live:after:rounded-full data-live:after:bg-inherit",
        )}
      />
      {children}
    </span>
  );
}
