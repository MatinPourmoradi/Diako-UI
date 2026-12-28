import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { cn } from "../../lib/cn.ts";
import { prefersReducedMotion } from "../../lib/motion.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    title: "On this page",
  },
  fa: {
    title: "در این صفحه",
  },
};

export interface AnchorItem {
  /** Id of the target element on the page. */
  id: string;
  label: string;
  /** 2 indents the item under the previous level-1 item. */
  level?: 1 | 2;
}

export interface AnchorProps {
  items: AnchorItem[];
  /** Visible title above the list; also the navigation's accessible name. */
  title?: string;
  /** Scrolling element that holds the targets. Default: the nearest scrolling ancestor (AppShell's content column), else the window. */
  container?: HTMLElement | null;
  /** Distance from the top of the scroll area (px) at which a section becomes current. */
  offset?: number;
  /** Called after an item is activated (e.g. to close a mobile panel). */
  onNavigate?: (id: string) => void;
  className?: string;
}

const BOTTOM_TOLERANCE_PX = 2;

function isScrolledToBottom(container: HTMLElement | null): boolean {
  // A box that cannot scroll is "at the bottom" trivially; that must not hand "current" to the last section.
  if (container) {
    return (
      container.scrollHeight > container.clientHeight + BOTTOM_TOLERANCE_PX &&
      container.scrollTop + container.clientHeight >= container.scrollHeight - BOTTOM_TOLERANCE_PX
    );
  }
  const root = document.documentElement;
  return (
    root.scrollHeight > window.innerHeight + BOTTOM_TOLERANCE_PX &&
    window.scrollY + window.innerHeight >= root.scrollHeight - BOTTOM_TOLERANCE_PX
  );
}

/** The current section is the last one whose top has passed `offset`; at the very bottom, the last one. */
function findCurrent(ids: string[], container: HTMLElement | null, offset: number): string | undefined {
  if (isScrolledToBottom(container)) return ids.at(-1);
  const top = container ? container.getBoundingClientRect().top : 0;
  let current = ids[0];
  for (const id of ids) {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top - top <= offset) current = id;
  }
  return current;
}

function hashId() {
  const hash = window.location.hash.slice(1);
  try {
    return decodeURIComponent(hash);
  } catch {
    // A malformed escape ("#50%") is still a hash; it just is not encoded.
    return hash;
  }
}

/** Inputs that mean the reader is scrolling by hand. */
const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/** The nearest ancestor that scrolls vertically, e.g. AppShell's content column; null means the window. */
function scrollParent(element: HTMLElement | null): HTMLElement | null {
  for (let node = element?.parentElement; node; node = node.parentElement) {
    // overflow-x: auto alone also computes overflow-y to auto, so the box must really be taller than it shows.
    if (/(auto|scroll)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight)
      return node;
  }
  return null;
}

/**
 * Tracks the current section while the window or `container` scrolls (one update per frame).
 * A jump (a click, or a deep link in the URL hash) pins its section as current until the reader scrolls
 * by hand; otherwise a short section near the bottom would hand "current" to the last one.
 */
function useCurrentSection(
  ids: string[],
  container: HTMLElement | null,
  offset: number,
  selfRef: RefObject<HTMLElement | null>,
) {
  // The hash is read after mount: the server does not know it, and both must render the same first item.
  const [current, setCurrent] = useState<string | undefined>(ids[0]);
  const pinned = useRef<string | null>(null);
  const idsKey = ids.join("\n");

  useEffect(() => {
    const targetIds = idsKey.split("\n");
    if (targetIds.includes(hashId())) pinned.current = hashId();
    // Search from a target, not from the nav: a long nav in its own scrolling rail would find the rail.
    const firstTarget = targetIds.map((id) => document.getElementById(id)).find(Boolean) ?? null;
    const box = container ?? scrollParent(firstTarget ?? selfRef.current);
    const scroller: HTMLElement | Window = box ?? window;
    const update = () => {
      frame = 0;
      setCurrent(pinned.current ?? findCurrent(targetIds, box, offset));
    };
    let frame = requestAnimationFrame(update);
    const schedule = () => {
      if (!frame && !pinned.current) frame = requestAnimationFrame(update);
    };
    const unpin = () => {
      pinned.current = null;
    };
    // A hash typed in the address bar (or a link elsewhere on the page) is a jump too.
    const followHash = () => {
      if (!targetIds.includes(hashId())) return;
      pinned.current = hashId();
      setCurrent(hashId());
    };
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", followHash);
    USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, unpin, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", followHash);
      USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, unpin));
    };
  }, [idsKey, container, offset, selfRef]);

  /** Marks a section current right away and keeps it until the reader scrolls by hand. */
  const pin = (id: string) => {
    pinned.current = id;
    setCurrent(id);
  };

  return [current, pin] as const;
}

/**
 * Keeps the current link visible when the list sits in its own scrolling box (a sticky rail taller than
 * the screen). Only that box moves, never the page: a box that also holds the target is left alone.
 */
function revealInRail(link: HTMLElement, currentId: string) {
  const rail = scrollParent(link);
  if (!rail || rail.contains(document.getElementById(currentId))) return;
  const linkBox = link.getBoundingClientRect();
  const railBox = rail.getBoundingClientRect();
  const margin = link.offsetHeight * 2;
  let delta = 0;
  if (linkBox.top - margin < railBox.top) delta = linkBox.top - margin - railBox.top;
  else if (linkBox.bottom + margin > railBox.bottom) delta = linkBox.bottom + margin - railBox.bottom;
  if (delta) rail.scrollBy({ top: delta, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Moves the single indicator onto the current link; only `translate` animates, the height snaps. */
function useIndicator(current: string | undefined) {
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const link =
      current && listRef.current?.querySelector<HTMLElement>(`[data-anchor-id="${CSS.escape(current)}"]`);
    if (!indicator || !link) return;
    if (!placed.current) {
      // The first placement jumps into position instead of gliding from the top.
      indicator.style.transitionDuration = "0s";
      requestAnimationFrame(() => indicator.style.removeProperty("transition-duration"));
      placed.current = true;
    }
    indicator.style.translate = `0 ${link.offsetTop}px`;
    indicator.style.blockSize = `${link.offsetHeight}px`;
    indicator.style.opacity = "1";
    revealInRail(link, current);
  }, [current]);

  return { listRef, indicatorRef };
}

/**
 * On-page table of contents. The current section is marked by an ink indicator that glides along a
 * hairline rail. Activating an item scrolls to the target, updates the URL hash and moves focus there.
 */
export function Anchor({ items, title, container = null, offset = 96, onNavigate, className }: AnchorProps) {
  const texts = useText(TEXT);
  title ??= texts.title;
  const ids = items.map((item) => item.id);
  const navRef = useRef<HTMLElement>(null);
  const [current, pin] = useCurrentSection(ids, container, offset, navRef);
  const { listRef, indicatorRef } = useIndicator(current);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    // Ctrl, ⌘ and Shift clicks open the section in a new tab or window, like any link.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    // Focus follows for keyboard and screen-reader users; targets need tabindex="-1".
    target.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
    pin(id);
    onNavigate?.(id);
  };

  return (
    <nav ref={navRef} aria-label={title} className={cn("flex flex-col gap-2", className)}>
      <p className="text-overline text-muted uppercase rtl:normal-case">{title}</p>
      <div className="relative">
        <span aria-hidden className="absolute inset-y-0 inset-s-0 w-px bg-subtle" />
        <span
          ref={indicatorRef}
          aria-hidden
          className="absolute inset-s-0 top-0 w-(--border-thick) rounded-full bg-selected opacity-0 transition-[translate] duration-(--duration-slow) ease-expo"
        />
        <ul ref={listRef} className="flex flex-col">
          {items.map(({ id, label, level = 1 }) => {
            const isCurrent = id === current;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-anchor-id={id}
                  aria-current={isCurrent ? "location" : undefined}
                  onClick={(event) => navigate(event, id)}
                  className={cn(
                    "block rounded-check py-1.5 pe-2 text-body-sm transition-colors duration-(--duration-fast)",
                    "focus-visible:shadow-focus",
                    level === 2 ? "ps-7" : "ps-4",
                    isCurrent ? "font-semibold text-primary" : "text-muted hover:text-primary",
                  )}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
