import { useLocale } from "diakokit";
import { shopTerm } from "../data/shop-fa.ts";

/** A text in both languages of the panel, for lists that live outside a component: `t(...item.label)`. */
export type Words = readonly [en: string, fa: string];

/**
 * The panel's words in the language the visitor chose. Both languages stand next to each other in the page:
 * `t("Orders", "سفارش‌ها")`. `term` does the same for the made-up shop data (names, cities, products).
 */
export function useWords() {
  const fa = useLocale() === "fa";
  return {
    t: (en: string, persian: string) => (fa ? persian : en),
    term: (text: string) => (fa ? shopTerm(text) : text),
  };
}
