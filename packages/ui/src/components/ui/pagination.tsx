import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    ariaLabel: "Pagination",
    previousLabel: "Previous page",
    nextLabel: "Next page",
    page: (page: string) => `Page ${page}`,
    ofLabel: (page: string, count: string) => `${page} of ${count}`,
  },
  fa: {
    ariaLabel: "صفحه‌بندی",
    previousLabel: "صفحهٔ قبل",
    nextLabel: "صفحهٔ بعد",
    page: (page: string) => `صفحهٔ ${page}`,
    ofLabel: (page: string, count: string) => `${page} از ${count}`,
  },
};

export interface PaginationProps {
  /** 1-based. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current one. Default 1 (at most seven items). */
  siblingCount?: number;
  /** full: numbered pages · compact: previous / next and "3 of 16". */
  variant?: "full" | "compact";
  "aria-label"?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Spoken per page, e.g. (n) => `Page ${n}`. The default uses the locale's digits, like the button. */
  pageLabel?: (page: number) => string;
  /** The compact counter, e.g. (page, count) => `${page} of ${count}`. */
  ofLabel?: (page: string, count: string) => string;
  className?: string;
}

type Slot = number | "gap-start" | "gap-end";

/** First, last, the current page with its siblings, and a gap wherever pages are skipped. */
function pageSlots(page: number, pageCount: number, siblings: number): Slot[] {
  const visible = siblings * 2 + 5;
  if (pageCount <= visible) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const start = Math.max(2, Math.min(page - siblings, pageCount - siblings * 2 - 2));
  const end = Math.min(pageCount - 1, Math.max(page + siblings, siblings * 2 + 3));
  const middle = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  return [
    1,
    ...(start > 2 ? ["gap-start" as const] : []),
    ...middle,
    ...(end < pageCount - 1 ? ["gap-end" as const] : []),
    pageCount,
  ];
}

const ITEM =
  "inline-grid h-(--control-sm) min-w-(--control-sm) cursor-pointer place-items-center rounded-control px-2 text-label-sm tabular-nums " +
  "outline-none transition-[background-color,color,scale] duration-(--duration-fast) focus-visible:shadow-focus " +
  "active:scale-(--scale-press) active:duration-(--duration-micro) disabled:pointer-events-none disabled:opacity-(--opacity-disabled)";

function StepButton({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(ITEM, "border border-ring-line hover:bg-hover")}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-(--icon-sm) rtl:-scale-x-100"
      >
        <path d={direction === "previous" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
      </svg>
    </button>
  );
}

/** Page-by-page navigation under a table or list. Numbers use the locale's digits. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  variant = "full",
  "aria-label": ariaLabel,
  previousLabel,
  nextLabel,
  pageLabel,
  ofLabel,
  className,
}: PaginationProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  previousLabel ??= texts.previousLabel;
  nextLabel ??= texts.nextLabel;
  ofLabel ??= texts.ofLabel;
  const locale = useLocale();
  const digits = (n: number) => formatNumber(n, locale, { useGrouping: false });
  const go = (target: number) => onPageChange(Math.min(pageCount, Math.max(1, target)));

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="flex flex-wrap items-center gap-1">
        <li>
          <StepButton
            direction="previous"
            label={previousLabel}
            disabled={page <= 1}
            onClick={() => go(page - 1)}
          />
        </li>
        {variant === "compact" ? (
          <li aria-live="polite" className="px-2 text-body-sm text-secondary tabular-nums">
            {ofLabel(digits(page), digits(pageCount))}
          </li>
        ) : (
          pageSlots(page, pageCount, siblingCount).map((slot) =>
            typeof slot === "number" ? (
              <li key={slot}>
                <button
                  type="button"
                  aria-label={pageLabel ? pageLabel(slot) : texts.page(digits(slot))}
                  aria-current={slot === page ? "page" : undefined}
                  onClick={() => go(slot)}
                  className={cn(
                    ITEM,
                    slot === page
                      ? "bg-selected text-on-selected"
                      : "text-secondary hover:bg-hover hover:text-primary",
                  )}
                >
                  {digits(slot)}
                </button>
              </li>
            ) : (
              <li key={slot} aria-hidden className="px-1 text-muted">
                …
              </li>
            ),
          )
        )}
        <li>
          <StepButton
            direction="next"
            label={nextLabel}
            disabled={page >= pageCount}
            onClick={() => go(page + 1)}
          />
        </li>
      </ul>
    </nav>
  );
}
