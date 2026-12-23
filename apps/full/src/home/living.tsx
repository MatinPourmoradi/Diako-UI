import { prefersReducedMotion } from "diakokit";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { Actor, Stopped } from "./actor.ts";

const BETWEEN_RUNS_MS = 900;
/** Long enough for any entrance or count-up of a fresh copy to finish out of sight. */
const SETTLE_MS = 1100;
/** Matches `.living` in styles.css: the fresh copy fades in, then the used one fades out. */
const SWAP_MS = 420;

interface LivingProps {
  active: boolean;
  play: (actor: Actor) => Promise<void>;
  cursorRef: RefObject<HTMLDivElement | null>;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

interface Copies {
  front: number;
  /** The next copy: it settles unseen, then takes the front's place. */
  next?: number;
  swapping?: boolean;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A component that an actor works while `active`. Nothing restarts when that begins: the actor uses the copy
 * already on screen. A used copy is replaced by a fresh one that made its entrance out of sight, so every
 * performance starts from the same state and no entrance is ever seen twice.
 */
export function Living({ active, play, cursorRef, className = "", style, children }: LivingProps) {
  const [copies, setCopies] = useState<Copies>({ front: 0 });
  const layers = useRef(new Map<number, HTMLDivElement>());
  const front = useRef(0);
  const used = useRef(false);
  const renewing = useRef<Promise<void>>(undefined);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const renew = useCallback(() => {
    if (!used.current) return Promise.resolve();
    renewing.current ??= (async () => {
      const next = front.current + 1;
      const show = async (value: Copies, ms: number) => {
        if (mounted.current) setCopies(value);
        await pause(ms);
      };
      await show({ front: front.current, next }, SETTLE_MS);
      await show({ front: front.current, next, swapping: true }, SWAP_MS);
      front.current = next;
      used.current = false;
      await show({ front: next }, 0);
      renewing.current = undefined;
    })();
    return renewing.current;
  }, []);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    const leaving = new AbortController();
    const { signal } = leaving;
    const perform = async () => {
      while (!signal.aborted) {
        await renew();
        const content = layers.current.get(front.current);
        const cursor = cursorRef.current;
        if (signal.aborted || !content || !cursor) return;
        used.current = true;
        const actor = new Actor(content, cursor, signal);
        await play(actor);
        await actor.wait(BETWEEN_RUNS_MS);
      }
    };
    perform().catch((error: unknown) => {
      if (!(error instanceof Stopped)) throw error;
    });
    return () => {
      leaving.abort();
      void renew();
    };
  }, [active, play, cursorRef, renew]);

  // The fresh copy comes first in the document, so look-ups by id find it and not the one about to go.
  const shown = copies.next === undefined ? [copies.front] : [copies.next, copies.front];
  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]">
      {shown.map((id) => (
        <div
          key={id}
          ref={(element) => {
            if (element) layers.current.set(id, element);
            else layers.current.delete(id);
          }}
          inert
          data-copy={id === copies.next ? "next" : "front"}
          data-swapping={copies.swapping || undefined}
          style={style}
          className={`living flex min-h-0 min-w-0 [grid-area:1/1] ${className}`}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
