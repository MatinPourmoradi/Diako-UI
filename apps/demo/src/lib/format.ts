import { formatDate, formatNumber, formatPercent, useLocale } from "diakokit";

/** What someone typed, for a search or a number: Persian digits as 0–9, one form of ی and ک, no case. */
export const plain = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replaceAll("٫", ".");

/** Money, counts and dates in the panel's language (Persian digits in Persian). */
export function useFormat() {
  const locale = useLocale();
  return {
    money: (value: number, digits = 0) =>
      formatNumber(value, locale, { style: "currency", currency: "USD", maximumFractionDigits: digits }),
    count: (value: number) => formatNumber(value, locale),
    percent: (value: number) => formatPercent(value, locale),
    /** Digits inside a text, like an order number: "#6200" / "#۶۲۰۰". */
    digits: (text: string) => text.replace(/\d/g, (digit) => formatNumber(Number(digit), locale)),
    date: (value: Date) => formatDate(value, locale, { month: "short", day: "numeric" }),
    /** "+12%" / "−4%", with a real minus sign; direction for the delta badge. */
    change: (current: number, previous: number) => {
      const percent = previous === 0 ? 0 : Math.round(((current - previous) / previous) * 100);
      const direction: "up" | "down" | "flat" = percent > 0 ? "up" : percent < 0 ? "down" : "flat";
      return {
        value: formatPercent(percent, locale, { signDisplay: "exceptZero" }).replace("-", "−"),
        direction,
        percent,
      };
    },
  };
}
