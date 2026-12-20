/**
 * Calendar arithmetic for Gregorian and Jalali (Persian) dates, with no date library: every calendar fact
 * comes from Intl.DateTimeFormat. Days are UTC epoch-day integers (0 = 1970-01-01), so time zones and DST
 * never shift a date. Values in and out are ISO "YYYY-MM-DD" strings (always Gregorian).
 */
import type { Locale } from "./diako-provider.tsx";

export type CalendarSystem = "gregory" | "persian";

export interface DateParts {
  year: number;
  /** 1–12 */
  month: number;
  day: number;
}

const MS_PER_DAY = 86_400_000;

export function isoToDay(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const [, y, m, d] = match.map(Number) as [number, number, number, number];
  const time = Date.UTC(y, m - 1, d);
  const date = new Date(time);
  return date.getUTCDate() === d && date.getUTCMonth() === m - 1 ? time / MS_PER_DAY : null;
}

export function dayToIso(day: number): string {
  return new Date(day * MS_PER_DAY).toISOString().slice(0, 10);
}

/** Today in the viewer's own time zone, as a UTC day. */
export function today(): number {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / MS_PER_DAY;
}

/** 0 = Sunday … 6 = Saturday (1970-01-01 was a Thursday). */
export const weekday = (day: number): number => (((day + 4) % 7) + 7) % 7;

/** Jalali weeks start on Saturday, Gregorian on Sunday. */
export const weekStart = (system: CalendarSystem): number => (system === "persian" ? 6 : 0);

const partsFormats = new Map<CalendarSystem, Intl.DateTimeFormat>();

export function toParts(day: number, system: CalendarSystem): DateParts {
  if (system === "gregory") {
    const date = new Date(day * MS_PER_DAY);
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
  }
  let format = partsFormats.get(system);
  if (!format) {
    format = new Intl.DateTimeFormat(`en-US-u-ca-${system}-nu-latn`, {
      timeZone: "UTC",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });
    partsFormats.set(system, format);
  }
  const parts: Partial<DateParts> = {};
  for (const part of format.formatToParts(day * MS_PER_DAY)) {
    if (part.type === "year" || part.type === "month" || part.type === "day") {
      parts[part.type] = Number.parseInt(part.value, 10);
    }
  }
  return parts as DateParts;
}

/** The first day of the month that contains `day`. */
export const monthStart = (day: number, system: CalendarSystem): number => day - toParts(day, system).day + 1;

/** Moves whole months (keeping the day of month where it exists, else the month's last day). */
export function addMonths(day: number, months: number, system: CalendarSystem): number {
  const keep = toParts(day, system).day;
  let start = monthStart(day, system);
  for (let step = 0; step < Math.abs(months); step++) {
    start = months > 0 ? monthStart(start + 32, system) : monthStart(start - 1, system);
  }
  return start + Math.min(keep, monthLength(start, system)) - 1;
}

export function monthLength(day: number, system: CalendarSystem): number {
  const start = monthStart(day, system);
  return monthStart(start + 32, system) - start;
}

/** The day for calendar parts, or null when they don't exist (e.g. Esfand 30 in a common year). */
export function fromParts({ year, month, day }: DateParts, system: CalendarSystem): number | null {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (system === "gregory") return isoToDay(`${String(year).padStart(4, "0")}-${pad(month)}-${pad(day)}`);
  // Estimate from the Jalali epoch (Nowruz ≈ 21 March 622 + 621 years), then walk to the exact day.
  const estimate = Math.round(Date.UTC(year + 621, 2, 21) / MS_PER_DAY) + (month - 1) * 30.5 + day - 1;
  let start = monthStart(Math.round(estimate), system);
  for (let guard = 0; guard < 4; guard++) {
    const parts = toParts(start, system);
    const diff = (year - parts.year) * 12 + (month - parts.month);
    if (diff === 0) break;
    start = monthStart(diff > 0 ? start + 32 : start - 1, system);
  }
  const parts = toParts(start, system);
  if (parts.year !== year || parts.month !== month || day > monthLength(start, system)) return null;
  return start + day - 1;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** The Intl tag for a Diako locale shown in a given calendar (fa → Persian digits). */
export function calendarTag(locale: Locale, system: CalendarSystem): string {
  return `${locale === "fa" ? "fa-IR" : "en-US"}-u-ca-${system}`;
}

const displayFormats = new Map<string, Intl.DateTimeFormat>();

export function formatDay(
  day: number,
  locale: Locale,
  system: CalendarSystem,
  options: Intl.DateTimeFormatOptions,
): string {
  const tag = calendarTag(locale, system);
  const key = `${tag}|${JSON.stringify(options)}`;
  let format = displayFormats.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(tag, { timeZone: "UTC", ...options });
    displayFormats.set(key, format);
  }
  return format.format(day * MS_PER_DAY);
}

/** Numeric date in the calendar's own order, with locale digits: 2026/11/25 or ۱۴۰۵/۰۹/۰۴. */
export function formatNumeric(day: number, locale: Locale, system: CalendarSystem): string {
  const { year, month, day: date } = toParts(day, system);
  const text = `${year}/${pad(month)}/${pad(date)}`;
  return locale === "fa" ? text.replace(/\d/g, (digit) => String.fromCharCode(0x06f0 + Number(digit))) : text;
}

/** Parses typed "yyyy/mm/dd" (also - or . and Persian or Arabic digits) in the given calendar. */
export function parseNumeric(text: string, system: CalendarSystem): number | null {
  const ascii = text
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
  const match = /^\s*(\d{4})\s*[-/.]\s*(\d{1,2})\s*[-/.]\s*(\d{1,2})\s*$/.exec(ascii);
  if (!match) return null;
  return fromParts({ year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) }, system);
}
