import { prefersReducedMotion } from "diakokit";
import { flushSync } from "react-dom";

/** Cross-fades the whole page while `update` changes the theme; plain update where that is not supported. */
export function withPageTransition(update: () => void) {
  if (!("startViewTransition" in document) || prefersReducedMotion()) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
