import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface ErrorStateProps {
  /** The big code. "offline" shows a no-signal glyph; any other string is shown as is. */
  code?: "404" | "403" | "500" | "offline" | (string & {});
  /** What happened, as the page heading ("This page does not exist"). */
  title: string;
  /** What to do next. No blame, no stack traces. */
  description?: ReactNode;
  /** A way out: Buttons (go back, retry with `loading`, request access, status page). */
  actions?: ReactNode;
  /** Heading level of the title. Default 1: the error is the page. */
  headingLevel?: 1 | 2 | 3;
  className?: string;
}

function OfflineGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-14"
    >
      <path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.5a10 10 0 0 1 4.3-2.3M15.5 10.6A10 10 0 0 1 19 12.5M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18" />
    </svg>
  );
}

/**
 * A full-page message for 404, 403, 500 and offline: a big code, a heading that says what happened, and a
 * way out. Works inside the shell (the sidebar stays) or on a bare page. The code is decorative; the title
 * is the heading. Digits stay Latin in every locale.
 */
export function ErrorState({
  code,
  title,
  description,
  actions,
  headingLevel = 1,
  className,
}: ErrorStateProps) {
  const Heading = `h${headingLevel}` as const;
  const digits = code && code !== "offline" ? [...code] : [];
  return (
    <div className={cn("grid justify-items-center gap-4 px-6 py-16 text-center", className)}>
      {code === "offline" ? (
        <span
          aria-hidden
          className="mb-2 grid size-28 place-items-center rounded-full bg-sunken text-secondary"
        >
          <OfflineGlyph />
        </span>
      ) : digits.length > 0 ? (
        <span
          aria-hidden
          dir="ltr"
          className="text-[clamp(5rem,3rem+8vw,7.5rem)] leading-none font-medium tracking-[-0.04em] text-primary tabular-nums"
        >
          {digits.map((d, i) => (
            // The middle digit of a three-digit code wears the brand colour.
            <span key={i} className={cn(digits.length === 3 && i === 1 && "text-brand")}>
              {d}
            </span>
          ))}
        </span>
      ) : null}
      <Heading className="m-0 text-h2 text-primary rtl:text-fa-h2">{title}</Heading>
      {description && <p className="m-0 max-w-[46ch] text-body text-secondary">{description}</p>}
      {actions && <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
