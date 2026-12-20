import { formatNumber } from "../../lib/format.ts";
import type { Locale } from "../../lib/diako-provider.tsx";

/** Formats bytes as B / KB / MB / GB with locale digits ("2.4 MB", "۲٫۴ MB"). */
export function formatFileSize(bytes: number, locale: Locale): string {
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${formatNumber(value, locale, { maximumFractionDigits: unit === 0 ? 0 : 1 })} ${units[unit]}`;
}
