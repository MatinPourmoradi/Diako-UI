import type { Locale } from "./diako-provider.tsx";

/** Persian numbers use Persian digits; Persian dates use the Jalali calendar. */
const INTL_LOCALE: Record<Locale, string> = { en: "en-US", fa: "fa-IR" };
/** The Intl locale tag for a Diako locale (Persian digits for fa). */
export const intlLocale = (locale: Locale): string => INTL_LOCALE[locale];

const DATE_LOCALE: Record<Locale, string> = { en: "en-US", fa: "fa-IR-u-ca-persian" };

const numberFormats = new Map<string, Intl.NumberFormat>();
const dateFormats = new Map<string, Intl.DateTimeFormat>();

function cached<F>(cache: Map<string, F>, locale: string, options: object, create: () => F): F {
  const key = `${locale}|${JSON.stringify(options)}`;
  let format = cache.get(key);
  if (!format) {
    format = create();
    cache.set(key, format);
  }
  return format;
}

export function formatNumber(value: number, locale: Locale, options: Intl.NumberFormatOptions = {}): string {
  const tag = INTL_LOCALE[locale];
  return cached(numberFormats, tag, options, () => new Intl.NumberFormat(tag, options)).format(value);
}

/** `value` is a percentage (33 → "33%" / "۳۳٪"). Pass `signDisplay: "exceptZero"` for deltas. */
export function formatPercent(value: number, locale: Locale, options: Intl.NumberFormatOptions = {}): string {
  return formatNumber(value / 100, locale, { style: "percent", maximumFractionDigits: 1, ...options });
}

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Accepts a Date or an ISO string; Diako stores ISO dates and formats at the edge. A date without a time
 * ("2026-12-21") is a calendar day, the same one in every time zone.
 */
export function formatDate(
  date: Date | string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
): string {
  const tag = DATE_LOCALE[locale];
  const value = typeof date === "string" ? new Date(date) : date;
  // JavaScript reads a date-only string as midnight UTC, so it must be written in UTC as well.
  const zoned = typeof date === "string" && DATE_ONLY.test(date) ? { ...options, timeZone: "UTC" } : options;
  return cached(dateFormats, tag, zoned, () => new Intl.DateTimeFormat(tag, zoned)).format(value);
}
