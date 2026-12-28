import { formatNumber } from "../../lib/format.ts";
import type { Locale } from "../../lib/diako-provider.tsx";

const UNITS: Record<Locale, string[]> = {
  en: ["B", "KB", "MB", "GB"],
  fa: ["بایت", "کیلوبایت", "مگابایت", "گیگابایت"],
};

/** Formats bytes in the locale's digits and units ("2.4 MB", "۲٫۴ مگابایت"). */
export function formatFileSize(bytes: number, locale: Locale): string {
  const units = UNITS[locale];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${formatNumber(value, locale, { maximumFractionDigits: unit === 0 ? 0 : 1 })} ${units[unit]}`;
}
