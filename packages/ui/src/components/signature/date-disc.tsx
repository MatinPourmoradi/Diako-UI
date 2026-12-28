import { cn } from "../../lib/cn.ts";
import { formatDate } from "../../lib/format.ts";
import { useLocale } from "../../lib/diako-provider.tsx";

export interface DateDiscProps {
  date: Date;
  /** Defaults from the locale: Jalali (persian) for fa, Gregorian otherwise. */
  calendar?: "gregory" | "persian";
  /** md: 88px disc · sm: 56px. */
  size?: "sm" | "md";
  className?: string;
}

const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/**
 * The day number in a hairline ring, with the weekday and month beside it. Not a button: pair it with a
 * RingButton to open a calendar. A new day rises in (the disc is keyed by the day).
 */
export function DateDisc({ date, calendar, size = "md", className }: DateDiscProps) {
  const locale = useLocale();
  const resolvedCalendar = calendar ?? (locale === "fa" ? "persian" : "gregory");
  const part = (options: Intl.DateTimeFormatOptions) =>
    formatDate(date, locale, { calendar: resolvedCalendar, ...options });

  return (
    <time dateTime={toIsoDate(date)} className={cn("relative inline-flex items-center gap-4", className)}>
      {/* Text, since aria-label is not allowed on <time>. */}
      <span className="sr-only">{part({ dateStyle: "full" })}</span>
      <span
        aria-hidden
        className={cn(
          "grid shrink-0 place-items-center overflow-hidden rounded-full border border-ring-line font-medium tabular-nums",
          size === "md" ? "size-(--datedisc) text-stat" : "size-14 text-stat-sm",
        )}
      >
        <span key={toIsoDate(date)} className="animate-rise-in">
          {part({ day: "numeric" })}
        </span>
      </span>
      <span aria-hidden className="grid text-body-lg leading-snug font-medium">
        {part({ weekday: "long" })}
        <span className="font-normal text-muted">{part({ month: "long" })}</span>
      </span>
    </time>
  );
}
