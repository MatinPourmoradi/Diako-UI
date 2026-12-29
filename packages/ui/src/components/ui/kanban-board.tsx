import {
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText, type Locale } from "../../lib/diako-provider.tsx";
import { motionTokens, prefersReducedMotion } from "../../lib/motion.ts";
import { Badge, type BadgeProps } from "./badge.tsx";
import { DropdownMenu } from "./dropdown-menu.tsx";
import { IconButton } from "./icon-button.tsx";

const TEXT = {
  en: {
    moveLabel: "Move to…",
    addLabel: (title: string) => `Add card to ${title}`,
    instructions: "Press Space to lift. Arrow keys move it, Space drops it, Escape cancels.",
  },
  fa: {
    moveLabel: "انتقال به…",
    addLabel: (title: string) => `افزودن کارت به ${title}`,
    instructions:
      "برای برداشتن کارت Space را بزنید. با کلیدهای جهت‌نما جابه‌جا کنید، با Space رها کنید و با Escape لغو کنید.",
  },
};

export interface KanbanColumn<Card> {
  id: string;
  title: string;
  cards: Card[];
}

/** What the board announces to screen readers. `card` is getCardLabel; numbers arrive in the locale's digits. */
export interface KanbanMessages {
  /** Default "Done, position 2 of 5". */
  position: (column: string, position: string, size: string) => string;
  /** The instructions follow it. */
  lifted: (card: string, position: string) => string;
  pickedUp: (card: string) => string;
  moved: (card: string, position: string) => string;
  returned: (card: string) => string;
  cancelled: (card: string) => string;
  /** The kind of element each card is. Default "Draggable card". */
  cardRole: string;
}

const MESSAGES: Record<Locale, KanbanMessages> = {
  en: {
    position: (column, position, size) => `${column}, position ${position} of ${size}`,
    lifted: (card, position) => `Lifted ${card}. ${position}.`,
    pickedUp: (card) => `Picked up ${card}.`,
    moved: (card, position) => `${card} moved to ${position}.`,
    returned: (card) => `${card} dropped back in place.`,
    cancelled: (card) => `Move cancelled. ${card} is back in place.`,
    cardRole: "Draggable card",
  },
  fa: {
    position: (column, position, size) => `${column}، جایگاه ${position} از ${size}`,
    lifted: (card, position) => `${card} برداشته شد. ${position}.`,
    pickedUp: (card) => `${card} برداشته شد.`,
    moved: (card, position) => `${card} جابه‌جا شد: ${position}.`,
    returned: (card) => `${card} سر جای خود برگشت.`,
    cancelled: (card) => `جابه‌جایی لغو شد. ${card} سر جای خود است.`,
    cardRole: "کارت قابل جابه‌جایی",
  },
};

export interface KanbanBoardProps<Card extends { id: string }> {
  /** 3–6 stages. More needs another view (a Table with a status column). */
  columns: KanbanColumn<Card>[];
  /** Card content, usually a KanbanCard. Keep controls out of it: the card itself is the drag target. */
  renderCard: (card: Card) => ReactNode;
  /** A card moved to `index` of the destination column (counted without the card). Update your state here. */
  onMove: (cardId: string, toColumnId: string, index: number) => void;
  /** Shows an add button in each column header. */
  onAdd?: (columnId: string) => void;
  /** The card's name in announcements and its Move menu. */
  getCardLabel: (card: Card) => string;
  "aria-label": string;
  /** Cap each column's height (CSS length); columns then scroll independently. */
  columnMaxHeight?: string;
  moveLabel?: string;
  addLabel?: (columnTitle: string) => string;
  /** Keyboard help read with every card. */
  instructions?: string;
  /** Replaces the announcements, e.g. for another language. */
  messages?: Partial<KanbanMessages>;
  className?: string;
}

export interface KanbanCardProps {
  title: ReactNode;
  tag?: { label: string; tone?: BadgeProps["tone"] };
  /** Avatar or UserCell at the end of the footer. */
  assignee?: ReactNode;
  /** Due date, comment count… at the start of the footer. */
  meta?: ReactNode;
}

interface Move {
  id: string;
  to: string;
  index: number;
  mode: "pointer" | "keyboard";
}

interface Ghost {
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

const INTERACTIVE = "button, a, input, textarea, select, [role='menuitem']";
const DRAG_THRESHOLD = 5;

/** Where `position: fixed` counts from: the viewport corner, or a transformed ancestor's corner. */
function fixedOrigin(near: Element): { left: number; top: number } {
  const probe = document.createElement("i");
  probe.style.cssText = "position:fixed;left:0;top:0";
  near.append(probe);
  const { left, top } = probe.getBoundingClientRect();
  probe.remove();
  return { left, top };
}
const TOUCH_HOLD_MS = 250;
const EDGE = 48;

/** Where a card sits in the columns. */
function locate<Card extends { id: string }>(columns: KanbanColumn<Card>[], id: string) {
  for (const column of columns) {
    const index = column.cards.findIndex((card) => card.id === id);
    const card = column.cards[index];
    if (card) return { column, index, card };
  }
  return undefined;
}

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    aria-hidden
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const MoveIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M5 12h14M13 6l6 6-6 6" className="rtl:-scale-x-100 rtl:origin-center" />
  </svg>
);

/**
 * Columns of cards that move through stages. Drag with a mouse or pen, long-press then drag on touch, or use
 * the keyboard (Space lifts, arrows move, Space drops, Escape cancels) or each card's "Move to…" menu.
 * Every move is announced. No dependencies.
 */
export function KanbanBoard<Card extends { id: string }>({
  columns,
  renderCard,
  onMove,
  onAdd,
  getCardLabel,
  "aria-label": ariaLabel,
  columnMaxHeight,
  moveLabel,
  addLabel,
  instructions,
  messages,
  className,
}: KanbanBoardProps<Card>) {
  const texts = useText(TEXT);
  moveLabel ??= texts.moveLabel;
  addLabel ??= texts.addLabel;
  instructions ??= texts.instructions;
  const locale = useLocale();
  const say = { ...useText(MESSAGES), ...messages };
  const [move, setMove] = useState<Move | null>(null);
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const [message, setMessage] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);
  const lists = useRef(new Map<string, HTMLUListElement>());
  const focusId = useRef<string | null>(null);
  /** Card positions measured just before a change, for the FLIP animation after it. */
  const before = useRef<Map<string, { left: number; top: number }> | null>(null);
  const helpId = useId();

  // The columns as they would look after the current move: the card leaves its column and lands at the target.
  const preview = useMemo(() => {
    if (!move) return columns;
    const found = locate(columns, move.id);
    if (!found) return columns;
    return columns.map((column) => {
      const cards = column.cards.filter((card) => card.id !== move.id);
      if (column.id === move.to) cards.splice(Math.min(move.index, cards.length), 0, found.card);
      return { ...column, cards };
    });
  }, [columns, move]);

  /** Measure every card where it is drawn now (mid-animation included), right before the cards reorder. */
  const snapshot = () => {
    const rects = new Map<string, { left: number; top: number }>();
    for (const element of boardRef.current?.querySelectorAll<HTMLElement>("[data-kanban-card]") ?? []) {
      const rect = element.getBoundingClientRect();
      rects.set(element.dataset.kanbanCard ?? "", { left: rect.left, top: rect.top });
    }
    before.current = rects;
    return rects;
  };

  // FLIP: after a reorder each card starts where it was drawn and glides to its new slot, so nothing jumps.
  useLayoutEffect(() => {
    const rects = before.current;
    if (!rects) return;
    before.current = null;
    if (prefersReducedMotion()) return;
    const { duration, ease } = motionTokens();
    for (const element of boardRef.current?.querySelectorAll<HTMLElement>("[data-kanban-card]") ?? []) {
      const old = rects.get(element.dataset.kanbanCard ?? "");
      if (!old) continue;
      for (const animation of element.getAnimations()) animation.cancel();
      const rect = element.getBoundingClientRect();
      const dx = old.left - rect.left;
      const dy = old.top - rect.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      element.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], {
        duration: duration.base || 220,
        easing: ease.standard || "ease",
      });
    }
  }, [preview]);

  // A card that moves to another column remounts there; keep keyboard focus on it.
  useLayoutEffect(() => {
    const id = focusId.current;
    if (!id) return;
    const element = boardRef.current?.querySelector<HTMLElement>(`[data-kanban-card="${CSS.escape(id)}"]`);
    if (element && document.activeElement !== element) element.focus();
    if (!move) focusId.current = null;
  }, [preview, move]);

  const titleOf = (columnId: string) => columns.find((c) => c.id === columnId)?.title ?? "";
  const labelOf = (id: string) => {
    const found = locate(columns, id);
    return found ? getCardLabel(found.card) : "";
  };
  const position = (to: string, index: number, id: string) => {
    const size = columns.find((c) => c.id === to)?.cards.filter((card) => card.id !== id).length ?? 0;
    return say.position(titleOf(to), formatNumber(index + 1, locale), formatNumber(size + 1, locale));
  };

  const commit = (next: Move) => {
    const origin = locate(columns, next.id);
    setMove(null);
    setGhost(null);
    if (!origin) return;
    if (origin.column.id === next.to && origin.index === next.index) {
      setMessage(say.returned(labelOf(next.id)));
      return;
    }
    onMove(next.id, next.to, next.index);
    setMessage(say.moved(labelOf(next.id), position(next.to, next.index, next.id)));
  };

  // ── Pointer dragging ──────────────────────────────────────────────────────

  /** The column and index under the pointer. */
  const targetAt = (x: number, y: number, id: string): { to: string; index: number } | undefined => {
    let best: { to: string; list: HTMLUListElement; distance: number } | undefined;
    for (const [to, list] of lists.current) {
      const rect = list.getBoundingClientRect();
      const distance = x < rect.left ? rect.left - x : x > rect.right ? x - rect.right : 0;
      if (!best || distance < best.distance) best = { to, list, distance };
    }
    if (!best) return undefined;
    const cards = [...best.list.querySelectorAll<HTMLElement>("[data-kanban-card]")].filter(
      (element) => element.dataset.kanbanCard !== id,
    );
    // Layout positions, not drawn ones: a card mid-glide must not flip the target back and forth.
    const listY = y - best.list.getBoundingClientRect().top + best.list.scrollTop;
    const index = cards.filter((element) => element.offsetTop + element.offsetHeight / 2 < listY).length;
    return { to: best.to, index };
  };

  const autoScroll = (x: number, y: number) => {
    const board = boardRef.current;
    if (board) {
      const rect = board.getBoundingClientRect();
      if (x < rect.left + EDGE) board.scrollLeft -= 12;
      else if (x > rect.right - EDGE) board.scrollLeft += 12;
    }
    for (const list of lists.current.values()) {
      const rect = list.getBoundingClientRect();
      if (x < rect.left || x > rect.right) continue;
      if (y < rect.top + EDGE) list.scrollTop -= 10;
      else if (y > rect.bottom - EDGE) list.scrollTop += 10;
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLLIElement>, id: string) => {
    if (event.button !== 0) return;
    // Reaching for the mouse puts a card lifted with the keyboard back; the next press can drag.
    if (move?.mode === "keyboard") {
      focusId.current = null;
      setMove(null);
      setMessage(say.cancelled(labelOf(move.id)));
      return;
    }
    if ((event.target as Element).closest(INTERACTIVE)) return;
    const element = event.currentTarget;
    const startX = event.clientX;
    const startY = event.clientY;
    const touch = event.pointerType === "touch";
    let started = false;
    let held = !touch;
    let current: Move | null = null;
    const startRect = element.getBoundingClientRect();
    const offsetX = startX - startRect.left;
    const offsetY = startY - startRect.top;
    const timer = touch ? setTimeout(() => (held = true), TOUCH_HOLD_MS) : undefined;

    const start = (x: number, y: number) => {
      const found = locate(columns, id);
      if (!found) return;
      const rect = element.getBoundingClientRect();
      const origin = fixedOrigin(boardRef.current ?? element);
      started = true;
      current = { id, to: found.column.id, index: found.index, mode: "pointer" };
      setMove(current);
      setGhost({
        x,
        y,
        offsetX: startX - rect.left + origin.left,
        offsetY: startY - rect.top + origin.top,
        width: rect.width,
        height: rect.height,
      });
      setMessage(say.pickedUp(getCardLabel(found.card)));
      document.body.style.userSelect = "none";
    };
    const onMovePointer = (e: PointerEvent) => {
      if (!started) {
        const far = Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD;
        if (!far) return;
        // A touch that moves before the hold is a scroll, not a drag.
        if (!held) return stop();
        start(e.clientX, e.clientY);
        return;
      }
      setGhost((g) => g && { ...g, x: e.clientX, y: e.clientY });
      autoScroll(e.clientX, e.clientY);
      const target = targetAt(e.clientX, e.clientY, id);
      if (target && current && (target.to !== current.to || target.index !== current.index)) {
        current = { ...current, ...target };
        snapshot();
        setMove(current);
      }
    };
    const preventScroll = (e: TouchEvent) => {
      if (started || held) e.preventDefault();
    };
    const onUp = (e: PointerEvent) => {
      if (started && current) {
        // The card lands from where the floating copy was let go, not from the placeholder.
        const rects = snapshot();
        rects.set(current.id, { left: e.clientX - offsetX, top: e.clientY - offsetY });
        commit(current);
      }
      stop();
    };
    const onCancel = () => {
      if (started) {
        setMove(null);
        setGhost(null);
        setMessage(say.cancelled(labelOf(id)));
      }
      stop();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    function stop() {
      clearTimeout(timer);
      document.body.style.userSelect = "";
      window.removeEventListener("pointermove", onMovePointer);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", onKey);
    }
    window.addEventListener("pointermove", onMovePointer);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", onKey);
  };

  // ── Keyboard ──────────────────────────────────────────────────────────────

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>, id: string) => {
    if (event.target !== event.currentTarget) return;
    const lifted = move?.mode === "keyboard" && move.id === id ? move : null;
    const key = event.key;

    if (!lifted) {
      if (key !== " " && key !== "Enter") return;
      event.preventDefault();
      const found = locate(columns, id);
      if (!found) return;
      focusId.current = id;
      setMove({ id, to: found.column.id, index: found.index, mode: "keyboard" });
      const at = position(found.column.id, found.index, id);
      setMessage(`${say.lifted(getCardLabel(found.card), at)} ${instructions}`);
      return;
    }

    if (key === " " || key === "Enter") {
      event.preventDefault();
      focusId.current = id;
      snapshot();
      commit(lifted);
      return;
    }
    // Tab leaves the card, so it goes back too, but the focus may go on.
    if (key === "Escape" || key === "Tab") {
      if (key === "Escape") {
        event.preventDefault();
        focusId.current = id;
      } else focusId.current = null;
      setMove(null);
      setMessage(say.cancelled(labelOf(id)));
      return;
    }
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const columnIndex = columns.findIndex((c) => c.id === lifted.to);
    let next = lifted;
    const sizeOf = (to: string) =>
      columns.find((c) => c.id === to)?.cards.filter((c) => c.id !== id).length ?? 0;
    if (key === "ArrowUp") next = { ...lifted, index: Math.max(0, lifted.index - 1) };
    else if (key === "ArrowDown") next = { ...lifted, index: Math.min(sizeOf(lifted.to), lifted.index + 1) };
    else if (key === "ArrowLeft" || key === "ArrowRight") {
      const step = (key === "ArrowRight") !== rtl ? 1 : -1;
      const column = columns[columnIndex + step];
      if (column) next = { ...lifted, to: column.id, index: Math.min(lifted.index, sizeOf(column.id)) };
    } else return;
    event.preventDefault();
    focusId.current = id;
    snapshot();
    setMove(next);
    setMessage(position(next.to, next.index, id));
  };

  const moveTo = (id: string, to: string) => {
    const size = columns.find((c) => c.id === to)?.cards.length ?? 0;
    focusId.current = id;
    snapshot();
    onMove(id, to, size);
    setMessage(say.moved(labelOf(id), titleOf(to)));
  };

  const dragged = move && ghost ? locate(columns, move.id)?.card : undefined;

  return (
    <div
      ref={boardRef}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "grid auto-cols-[minmax(240px,1fr)] grid-flow-col items-start gap-4 overflow-x-auto pb-2",
        className,
      )}
    >
      <span id={helpId} className="sr-only">
        {instructions}
      </span>
      <span aria-live="assertive" className="sr-only">
        {message}
      </span>

      {preview.map((column) => (
        <section
          key={column.id}
          aria-label={column.title}
          className="grid min-w-0 nests gap-2 rounded-card bg-sunken p-3 [--corner:var(--radius-card)] [--inset:0.75rem]"
        >
          <header className="flex items-center gap-2 px-1 pt-1 pb-2 text-[13px] font-semibold text-primary">
            <h3 className="m-0 min-w-0 truncate text-[13px] font-semibold">{column.title}</h3>
            <Badge tone="neutral" size="sm">
              {formatNumber(columns.find((c) => c.id === column.id)?.cards.length ?? 0, locale)}
            </Badge>
            {onAdd && (
              <IconButton
                size="sm"
                variant="ghost"
                aria-label={addLabel(column.title)}
                icon={<PlusIcon />}
                onClick={() => onAdd(column.id)}
                className="ms-auto"
              />
            )}
          </header>
          <ul
            ref={(element) => {
              if (element) lists.current.set(column.id, element);
              else lists.current.delete(column.id);
            }}
            style={columnMaxHeight ? { maxHeight: columnMaxHeight } : undefined}
            className={cn(
              "relative m-0 grid min-h-14 list-none content-start gap-2 p-0",
              columnMaxHeight && "overflow-y-auto",
            )}
          >
            {column.cards.map((card) => {
              const active = move?.id === card.id;
              const placeholder = active && move.mode === "pointer";
              const lifted = active && move.mode === "keyboard";
              const label = getCardLabel(card);
              const others = columns.filter((c) => c.id !== column.id);
              return (
                <li
                  key={card.id}
                  data-kanban-card={card.id}
                  tabIndex={0}
                  aria-roledescription={say.cardRole}
                  aria-describedby={helpId}
                  onPointerDown={(event) => onPointerDown(event, card.id)}
                  onKeyDown={(event) => onKeyDown(event, card.id)}
                  style={placeholder && ghost ? { height: ghost.height } : undefined}
                  className={cn(
                    "group/card relative cursor-grab touch-manipulation rounded-box outline-none select-none",
                    "focus-visible:shadow-focus",
                    placeholder &&
                      "border-[length:var(--border-dashed)] border-dashed border-(--border-strong) [&>*]:invisible",
                    lifted && "z-1 -rotate-1 shadow-popover motion-reduce:rotate-0",
                  )}
                >
                  {renderCard(card)}
                  {others.length > 0 && (
                    <span
                      className={cn(
                        "absolute end-2 top-2 opacity-0 transition-opacity duration-(--duration-fast)",
                        "group-focus-within/card:opacity-100 group-hover/card:opacity-100 [@media(hover:none)]:opacity-100",
                      )}
                    >
                      <DropdownMenu
                        trigger={
                          <IconButton
                            size="sm"
                            variant="soft"
                            tooltip={false}
                            aria-label={`${moveLabel} ${label}`}
                            icon={<MoveIcon />}
                          />
                        }
                        items={[
                          { type: "label", label: moveLabel },
                          ...others.map((target) => ({
                            label: target.title,
                            onSelect: () => moveTo(card.id, target.id),
                          })),
                        ]}
                      />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {ghost && dragged && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-50 rounded-box shadow-popover [--radius-box:calc(var(--radius-card)-0.75rem)]"
          style={{
            // Physical corner on purpose: the transform uses clientX/clientY, which are left/top based.
            top: 0,
            left: 0,
            width: ghost.width,
            transform: `translate(${ghost.x - ghost.offsetX}px, ${ghost.y - ghost.offsetY}px)${prefersReducedMotion() ? "" : " rotate(2deg)"}`,
          }}
        >
          {renderCard(dragged)}
        </div>
      )}
    </div>
  );
}

/** A Kanban card: tag, title, and a footer with meta and the assignee. */
export function KanbanCard({ title, tag, assignee, meta }: KanbanCardProps) {
  return (
    <div className="grid gap-2 rounded-box border border-card-line bg-card p-3 transition-shadow duration-(--duration-fast) group-hover/card:shadow-card-hover">
      {tag && (
        <Badge tone={tag.tone ?? "neutral"} size="sm" className="justify-self-start">
          {tag.label}
        </Badge>
      )}
      <p className="m-0 text-body-sm font-medium text-primary">{title}</p>
      {(meta || assignee) && (
        <div className="flex items-center gap-2 text-caption text-muted">
          <span className="min-w-0 flex-1 truncate">{meta}</span>
          {assignee}
        </div>
      )}
    </div>
  );
}
