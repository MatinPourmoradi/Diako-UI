import { createContext, use, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Divider } from "./divider.tsx";

type Tone = "neutral" | "brand" | "success" | "danger" | "ink";

export interface TimelineItemProps {
  /** Icon in the disc (default variant). */
  icon?: ReactNode;
  /** Colour only state changes (approved, failed); leave the rest neutral. */
  tone?: Tone;
  /** Formatted time in the locale calendar ("2 hours ago", "۲۷ آذر"). */
  time: string;
  /** ISO timestamp for <time datetime>. */
  dateTime?: string;
  /** A quoted note under the event (a comment, a reason). */
  quote?: ReactNode;
  children: ReactNode;
  className?: string;
}

export interface TimelineProps {
  /** icons: 28px discs; compact: 8px dots for dense feeds. */
  variant?: "icons" | "compact";
  /** Shorthand for TimelineItem children. */
  items?: (Omit<TimelineItemProps, "children"> & { id: string; content: ReactNode })[];
  "aria-label"?: string;
  children?: ReactNode;
  className?: string;
}

export interface TimelineGroupProps {
  /** Day label ("Today", "December 17"). */
  label: ReactNode;
  children: ReactNode;
}

const TimelineContext = createContext<{ compact: boolean; mounted: { current: boolean } }>({
  compact: false,
  mounted: { current: false },
});

const DISC: Record<Tone, string> = {
  neutral: "bg-sunken text-secondary",
  brand: "bg-brand text-on-brand",
  success: "bg-success text-on-success",
  danger: "bg-danger text-on-danger",
  ink: "bg-inverse text-on-inverse",
};
const DOT: Record<Tone, string> = {
  neutral: "bg-(--border-strong)",
  brand: "bg-brand",
  success: "bg-success",
  danger: "bg-danger",
  ink: "bg-inverse",
};

/**
 * A vertical sequence of events, newest first, as an ordered list. The rail sits at inline-start. Items
 * added after the first render (new activity, "Load more") fade in; the first render is static.
 */
export function Timeline({
  variant = "icons",
  items,
  "aria-label": ariaLabel,
  children,
  className,
}: TimelineProps) {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  return (
    <TimelineContext value={{ compact: variant === "compact", mounted }}>
      <ol aria-label={ariaLabel} className={cn("m-0 grid list-none p-0", className)}>
        {items?.map(({ id, content, ...item }) => (
          <TimelineItem key={id} {...item}>
            {content}
          </TimelineItem>
        ))}
        {children}
      </ol>
    </TimelineContext>
  );
}

/** One event: disc or dot, text, time and an optional quote. */
export function TimelineItem({
  icon,
  tone = "neutral",
  time,
  dateTime,
  quote,
  children,
  className,
}: TimelineItemProps) {
  const { compact, mounted } = use(TimelineContext);
  // Decided once, at mount: only items that arrive later animate.
  const [enter] = useState(() => mounted.current);
  return (
    <li
      className={cn(
        "relative grid gap-x-3 pb-5 last:pb-0",
        "before:absolute before:w-0.5 before:rounded-full before:bg-subtle last:before:hidden",
        compact
          ? "grid-cols-[8px_minmax(0,1fr)] before:start-[3px] before:top-[22px] before:bottom-[-6px]"
          : "grid-cols-[28px_minmax(0,1fr)] before:start-[13px] before:top-[30px] before:bottom-0.5",
        enter && "animate-drop-in motion-reduce:animate-none",
        className,
      )}
    >
      {compact ? (
        <span aria-hidden className={cn("mt-2 size-2 rounded-full", DOT[tone])} />
      ) : (
        <span
          aria-hidden
          className={cn("grid size-7 place-items-center rounded-full [&_svg]:size-(--icon-sm)", DISC[tone])}
        >
          {icon}
        </span>
      )}
      <div className={cn("grid min-w-0 gap-1 text-body-sm", !compact && "pt-[3px]")}>
        <div className="text-primary [&_b]:font-semibold">{children}</div>
        <time dateTime={dateTime} className="text-caption text-muted">
          {time}
        </time>
        {quote && (
          <blockquote className="m-0 mt-1 rounded-popover bg-sunken p-3 text-[13px] leading-5 text-secondary">
            {quote}
          </blockquote>
        )}
      </div>
    </li>
  );
}

/** A day of events under a Divider label, inside a Timeline. */
export function TimelineGroup({ label, children }: TimelineGroupProps) {
  return (
    <li className="grid gap-4 pb-5 last:pb-0">
      <Divider label={label} />
      <ol className="m-0 grid list-none p-0">{children}</ol>
    </li>
  );
}
