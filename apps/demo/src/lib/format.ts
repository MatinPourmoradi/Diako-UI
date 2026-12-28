import { formatDate, formatNumber, formatPercent, useLocale } from "diakokit";

/** Money, counts and dates in the panel's language (Persian digits in Persian). */
export function useFormat() {
  const locale = useLocale();
  return {
    money: (value: number, digits = 0) =>
      formatNumber(value, locale, { style: "currency", currency: "USD", maximumFractionDigits: digits }),
    count: (value: number) => formatNumber(value, locale),
    date: (value: Date) => formatDate(value, locale, { month: "short", day: "numeric" }),
    /** "+12%" / "−4%", with a real minus sign; direction for the delta badge. */
    change: (current: number, previous: number) => {
      const percent = previous === 0 ? 0 : Math.round(((current - previous) / previous) * 100);
      const direction: "up" | "down" | "flat" = percent > 0 ? "up" : percent < 0 ? "down" : "flat";
      const sign = percent > 0 ? "+" : percent < 0 ? "−" : "";
      return { value: `${sign}${formatPercent(Math.abs(percent), locale)}`, direction, percent };
    },
  };
}
