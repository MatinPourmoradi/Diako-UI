import { prefersReducedMotion } from "diakokit";
import { flushSync } from "react-dom";

const canTransition = () => "startViewTransition" in document && !prefersReducedMotion();

/** Where the visitor last pressed; a wave starts there. */
let press = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", (event) => {
    if (event.isTrusted) press = { x: event.clientX, y: event.clientY };
  });
}

/** Morphs between two states of the page; plain update where that is not supported. */
export function withPageTransition(update: () => void): Promise<void> {
  if (!canTransition()) {
    update();
    return Promise.resolve();
  }
  return document.startViewTransition(() => flushSync(update)).finished.then(() => undefined);
}

/** Lets a new look spread over the page in a circle from where the visitor pressed. */
export function withWave(update: () => void) {
  if (!canTransition()) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.wave = "";
  const transition = document.startViewTransition(() => flushSync(update));
  const { x, y } = press;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  void transition.ready.then(
    () =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        {
          duration: 750,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    () => undefined,
  );
  void transition.finished.finally(() => delete root.dataset.wave);
}
