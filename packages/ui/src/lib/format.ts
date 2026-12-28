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

/** Persian and Arabic digits as 0–9: what someone typed, for a value the program reads. */
export const latinDigits = (text: string): string =>
  text.replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 0xf));

/** A plain number as text ("12.5") in Persian digits ("۱۲٫۵"), for a field that is being typed in. */
export const localNumber = (text: string): string =>
  text.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".charAt(Number(digit))).replace(".", "٫");

const SAME_LETTER: Record<string, string> = {
  ي: "ی",
  ى: "ی",
  ك: "ک",
  ة: "ه",
  أ: "ا",
  إ: "ا",
  آ: "ا",
  "\u200c": " ",
};
/**
 * Text as a search compares it: no case, and one form for the letters and digits that Persian and Arabic
 * keyboards write differently (ي and ی, ك and ک). One character stays one character, so positions still fit.
 */
export const searchText = (text: string): string =>
  latinDigits(text.toLocaleLowerCase()).replace(
    /[يىكةأإآ\u200c]/g,
    (letter) => SAME_LETTER[letter] ?? letter,
  );

const DATE_PARTS = ["weekday", "day", "month", "year"];
/**
 * Browsers write some Jalali dates back to front ("۱۴۰۵ دی ۷, دوشنبه", "۱۴۰۵ دی"). A date that starts with its
 * year and names its month is put in the order Persian uses: "دوشنبه ۷ دی ۱۴۰۵", "دی ۱۴۰۵".
 */
export function writeDate(format: Intl.DateTimeFormat, value: Date | number): string {
  const parts = format.formatToParts(value);
  const written = (type: string) => parts.find((part) => part.type === type)?.value;
  if (parts[0]?.type !== "year" || !/\p{L}/u.test(written("month") ?? "")) return format.format(value);
  const end = parts.findLastIndex((part) => DATE_PARTS.includes(part.type));
  const time = parts.slice(end + 1).map((part) => part.value);
  return DATE_PARTS.map(written).filter(Boolean).join(" ") + time.join("");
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
  return writeDate(
    cached(dateFormats, tag, zoned, () => new Intl.DateTimeFormat(tag, zoned)),
    value,
  );
}
