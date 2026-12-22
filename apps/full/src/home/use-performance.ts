import { prefersReducedMotion } from "diakokit";
import { useEffect, useRef, useState } from "react";
import { Actor, Stopped } from "./actor.ts";

const BETWEEN_RUNS_MS = 1100;

/**
 * While `active`, starts the component afresh (give the returned `run` to it as a key), so its entrance plays,
 * and lets an actor work it, over and over.
 */
export function usePerformance(active: boolean, play: (actor: Actor) => Promise<void>) {
  const contentRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    const leaving = new AbortController();
    const { signal } = leaving;
    const perform = async () => {
      while (!signal.aborted) {
        setRun((value) => value + 1);
        // The fresh component needs a frame to mount before anything can point at it.
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const content = contentRef.current;
        const cursor = cursorRef.current;
        if (signal.aborted || !content || !cursor) return;
        const actor = new Actor(content, cursor, signal);
        await play(actor);
        await actor.wait(BETWEEN_RUNS_MS);
      }
    };
    perform().catch((error: unknown) => {
      if (!(error instanceof Stopped)) throw error;
    });
    return () => leaving.abort();
  }, [active, play]);

  return { contentRef, cursorRef, run };
}
