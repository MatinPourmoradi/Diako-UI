/** Motion tokens and hooks (MOTION.md). */
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

const DURATIONS = ["micro", "fast", "base", "slow", "slower"] as const;
const EASINGS = ["standard", "enter", "exit", "spring", "expo"] as const;

export type DurationName = (typeof DURATIONS)[number];
export type EasingName = (typeof EASINGS)[number];

export interface MotionTokens {
  /** Milliseconds. */
  duration: Record<DurationName, number>;
  /** CSS cubic-bezier() strings. */
  ease: Record<EasingName, string>;
}

/** GSAP equivalents of the CSS easing tokens. */
export const GSAP_EASE: Record<EasingName, string> = {
  standard: "power2.out",
  enter: "power3.out",
  exit: "power2.in",
  spring: "back.out(1.7)",
  expo: "expo.out",
};

let cachedTokens: MotionTokens | undefined;

/** Reads the duration and easing tokens from :root once and caches them (for JS-driven motion). */
export function motionTokens(): MotionTokens {
  if (cachedTokens) return cachedTokens;
  const style = getComputedStyle(document.documentElement);
  const read = (name: string) => style.getPropertyValue(name).trim();
  cachedTokens = {
    duration: Object.fromEntries(
      DURATIONS.map((d) => [d, parseFloat(read(`--duration-${d}`))]),
    ) as MotionTokens["duration"],
    ease: Object.fromEntries(EASINGS.map((e) => [e, read(`--ease-${e}`)])) as MotionTokens["ease"],
  };
  return cachedTokens;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// ── Entrances ─────────────────────────────────────────────────────────────────

/**
 * MOTION.md rule 6: one shared observer for every entrance in the page. Several steps, so a tall element (a
 * bento grid on a phone) is checked again as more of it shows. No bottom margin: an element that rests at the
 * very end of a page could never leave it, and would stay hidden.
 */
const REVEAL_OPTIONS: IntersectionObserverInit = { threshold: [0, 0.02, 0.05, 0.1, 0.2] };
const REVEAL_SHARE = 0.2;

/**
 * Seen once 20% of the element is visible, or once it fills 20% of the viewport: an element taller than
 * five viewports could never show 20% of itself at once.
 */
const isSeen = (entry: IntersectionObserverEntry) =>
  entry.isIntersecting &&
  (entry.intersectionRatio >= REVEAL_SHARE ||
    entry.intersectionRect.height >= (entry.rootBounds?.height ?? window.innerHeight) * REVEAL_SHARE);
/** Rule 7: a stagger animates at most 12 siblings; the rest arrive with the twelfth. */
const STAGGER_CAP = 11;

let sharedObserver: IntersectionObserver | undefined;
const onEnter = new WeakMap<Element, Set<() => void>>();

/** Calls `callback` once, the first time `element` scrolls into view. Returns a cleanup. */
export function observeOnce(element: Element, callback: () => void): () => void {
  if (typeof IntersectionObserver === "undefined") {
    callback();
    return () => {};
  }
  sharedObserver ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!isSeen(entry)) continue;
      sharedObserver?.unobserve(entry.target);
      onEnter.get(entry.target)?.forEach((run) => run());
      onEnter.delete(entry.target);
    }
  }, REVEAL_OPTIONS);
  // Several hooks can wait for the same element (a reveal and a count-up).
  const waiting = onEnter.get(element) ?? new Set();
  onEnter.set(element, waiting.add(callback));
  sharedObserver.observe(element);
  return () => {
    waiting.delete(callback);
    if (waiting.size > 0 || onEnter.get(element) !== waiting) return;
    sharedObserver?.unobserve(element);
    onEnter.delete(element);
  };
}

/**
 * Staggered entrance for a container's children. Render the container with data-reveal="pending"
 * (children start hidden, so nothing flashes); the first time it enters the viewport it becomes "in", and
 * each child rises in turn (globals.css). Runs once; never on scroll back.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  /** cap: siblings that stagger (12 for tiles and rows; 60 for DotMatrix dots, rule 7). */
  { enabled = true, cap = STAGGER_CAP + 1 }: { enabled?: boolean; cap?: number } = {},
) {
  useEffect(() => {
    const container = ref.current;
    if (!container || !enabled) return;
    [...container.children].forEach((child, index) => {
      (child as HTMLElement).style.setProperty("--i", String(Math.min(index, cap - 1)));
    });
    return observeOnce(container, () => {
      container.dataset.reveal = "in";
    });
  }, [ref, enabled, cap]);
}

/** True from the first time the element scrolls into view (e.g. to draw a gauge arc once). */
export function useSeen(ref: RefObject<Element | null>): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return observeOnce(element, () => setSeen(true));
  }, [ref]);
  return seen;
}

// ── Count-up ──────────────────────────────────────────────────────────────────

/** GSAP is an optional peer dependency: without it (or offline) the motion is skipped, never the content. */
const loadGsap = () =>
  import("gsap").then(
    (module) => module.gsap,
    () => undefined,
  );

interface CountUpOptions {
  /** Seconds; defaults to duration-slower. */
  duration?: number;
  /** Formats the in-between and final numbers (locale digits). */
  format?: (value: number) => string;
  /** Off: the hook only keeps the text in sync with `value`. */
  enabled?: boolean;
}

/**
 * Counts the number in `ref` up from 0 the first time it is seen, and from the old value on later changes
 * (GSAP, imported lazily). The hook owns the element's text: render it empty. It writes textContent, so
 * React does not re-render per frame. Under reduced motion, when disabled, or when GSAP is not installed, the
 * final value shows at once.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>, value: number, options: CountUpOptions = {}) {
  const { duration, format = String, enabled = true } = options;
  const formatRef = useRef(format);
  const shown = useRef<number | null>(null);
  const tweening = useRef(false);

  // Keep the latest formatter; when it changes (e.g. the locale), re-write the resting value with it.
  useLayoutEffect(() => {
    formatRef.current = format;
    if (ref.current && shown.current !== null && !tweening.current)
      ref.current.textContent = format(shown.current);
  });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const write = (n: number) => {
      element.textContent = formatRef.current(n);
    };
    if (!enabled || prefersReducedMotion()) {
      write(value);
      shown.current = value;
      return;
    }
    // Before the first paint: 0, so the number never flashes its final value before counting.
    if (shown.current === null) write(0);

    let cancelled = false;
    let stop: (() => void) | undefined;
    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled) return;
      if (!gsap) {
        shown.current = value;
        write(value);
        return;
      }
      tweening.current = true;
      // First view: a quick expo burst. A later change rolls slower and evenly, so the digits can be read
      // ticking over (MOTION.md: duration-slower × 1.5, ease-standard).
      const change = shown.current !== null;
      const state = { n: shown.current ?? 0 };
      const tween = gsap.to(state, {
        n: value,
        duration: duration ?? (motionTokens().duration.slower * (change ? 1.5 : 1)) / 1000,
        ease: change ? GSAP_EASE.standard : GSAP_EASE.expo,
        onUpdate: () => write(state.n),
        onComplete: () => {
          tweening.current = false;
          shown.current = value;
          write(value);
        },
      });
      stop = () => {
        tween.kill();
        tweening.current = false;
        // Interrupted by a new value: the next count starts from the number on screen, not the old target.
        shown.current = state.n;
      };
    };

    if (shown.current !== null) {
      void run();
      return () => {
        cancelled = true;
        stop?.();
      };
    }
    const unobserve = observeOnce(element, () => void run());
    return () => {
      cancelled = true;
      unobserve();
      stop?.();
    };
  }, [ref, value, duration, enabled]);
}

// ── Magnetic pull ─────────────────────────────────────────────────────────────

interface MagneticOptions {
  /** Share of the pointer's distance from the centre that the element follows. */
  strength?: number;
  /** Maximum pull in px (MOTION.md: 6). */
  max?: number;
  enabled?: boolean;
}

/**
 * Pulls the element a few pixels toward a fine pointer and springs it back on leave (GSAP quickTo, imported
 * lazily). Off for touch, coarse pointers and reduced motion.
 *
 * GSAP tweens a plain object and the hook writes the result to the element's `translate` property. Tweening
 * the element's x / y directly would make GSAP write `transform` and reset `scale` inline, which breaks
 * the press scale. The hook therefore owns `translate` on this element; `scale` and `rotate` stay free.
 */
export function useMagnetic(
  target: RefObject<HTMLElement | null> | HTMLElement | null,
  options: MagneticOptions = {},
) {
  const { strength = 0.25, max = 6, enabled = true } = options;
  useEffect(() => {
    const element = target && "current" in target ? target.current : target;
    if (!element || !enabled || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches)
      return;
    let cancelled = false;
    let cleanup = () => {};
    void loadGsap().then((gsap) => {
      if (cancelled || !gsap) return;
      const offset = { x: 0, y: 0 };
      const apply = () => {
        element.style.translate = `${offset.x}px ${offset.y}px`;
      };
      const follow = { duration: 0.4, ease: GSAP_EASE.expo, onUpdate: apply };
      // The spring back ends these two for good, so each hover starts with new ones.
      let pull: Record<"x" | "y", (value: number) => void> | undefined;
      const clamp = (value: number) => Math.max(-max, Math.min(max, value));
      const move = (event: PointerEvent) => {
        if (!pull) {
          gsap.killTweensOf(offset);
          pull = { x: gsap.quickTo(offset, "x", follow), y: gsap.quickTo(offset, "y", follow) };
        }
        const box = element.getBoundingClientRect();
        pull.x(clamp((event.clientX - (box.left + box.width / 2)) * strength));
        pull.y(clamp((event.clientY - (box.top + box.height / 2)) * strength));
      };
      const release = () => {
        pull = undefined;
        gsap.to(offset, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: GSAP_EASE.spring,
          overwrite: true,
          onUpdate: apply,
        });
      };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", release);
      cleanup = () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", release);
        gsap.killTweensOf(offset);
        element.style.removeProperty("translate");
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [target, strength, max, enabled]);
}

// ── Shared selection indicator ────────────────────────────────────────────────

/**
 * Moves one indicator element onto the active item of a list (FloatingRail disc, Sidebar pill), so the
 * selection glides instead of jumping. Items carry `data-indicator-key`; the active one is found by key.
 * Only `translate` should transition on the indicator; its size snaps. The first placement never glides.
 * Writes the indicator's style directly, so React does not re-render to animate it. The offset is measured
 * from inline-start and multiplied by --hl-dir, so a direction switch needs no new measurement; a resize of
 * the list measures again.
 */
export function useSharedIndicator(
  containerRef: RefObject<HTMLElement | null>,
  indicatorRef: RefObject<HTMLElement | null>,
  activeKey: string | null | undefined,
) {
  const placed = useRef(false);
  useLayoutEffect(() => {
    const container = containerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;
    const place = () => {
      const active =
        activeKey == null
          ? null
          : container.querySelector<HTMLElement>(`[data-indicator-key="${CSS.escape(activeKey)}"]`);
      if (!active) {
        indicator.style.opacity = "0";
        return;
      }
      if (!placed.current) {
        indicator.style.transitionDuration = "0s";
        requestAnimationFrame(() => indicator.style.removeProperty("transition-duration"));
        placed.current = true;
      }
      const rtl = getComputedStyle(container).direction === "rtl";
      const parentWidth = active.offsetParent?.clientWidth ?? container.clientWidth;
      const start = rtl ? parentWidth - active.offsetLeft - active.offsetWidth : active.offsetLeft;
      indicator.style.insetInlineStart = "0";
      indicator.style.top = "0";
      indicator.style.translate = `calc(${start}px * var(--hl-dir, 1)) ${active.offsetTop}px`;
      indicator.style.inlineSize = `${active.offsetWidth}px`;
      indicator.style.blockSize = `${active.offsetHeight}px`;
      indicator.style.opacity = "1";
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(place);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, indicatorRef, activeKey]);
}

// ── Typing ────────────────────────────────────────────────────────────────────

interface TypeOnceOptions {
  /** sessionStorage key: the text types once per session, then shows at once. */
  key: string;
  /** Characters per second (MOTION.md: 24ms per character ≈ 42). */
  cps?: number;
}

/**
 * Types `text` into the element once per session (no library). The hook owns the element's text: render it
 * empty and give the full text to assistive tech separately. Skipped under reduced motion; never delays focus.
 */
export function useTypeOnce(
  ref: RefObject<HTMLElement | null>,
  text: string,
  { key, cps = 42 }: TypeOnceOptions,
) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const storageKey = `diako-typed:${key}`;
    let typedBefore = false;
    try {
      typedBefore = sessionStorage.getItem(storageKey) === "1";
    } catch {
      // Storage can be blocked; then the text simply types again.
    }
    if (typedBefore || prefersReducedMotion()) {
      element.textContent = text;
      return;
    }
    const characters = [...text];
    let shown = 0;
    element.textContent = "";
    const timer = window.setInterval(() => {
      shown += 1;
      element.textContent = characters.slice(0, shown).join("");
      if (shown < characters.length) return;
      window.clearInterval(timer);
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        // See above.
      }
    }, 1000 / cps);
    return () => {
      window.clearInterval(timer);
      element.textContent = text;
    };
  }, [ref, text, key, cps]);
}
