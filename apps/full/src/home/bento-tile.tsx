import { prefersReducedMotion, Tile } from "diakokit";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { spacedName } from "../lib/names.ts";
import { Actor, Stopped } from "./actor.ts";
import type { Camera } from "./camera.ts";
import type { TileSpec } from "./tiles.tsx";

interface BentoTileProps {
  spec: TileSpec;
  camera: Camera;
  /** Order of arrival when the page opens. */
  order: number;
  active: boolean;
  /** Another tile is playing; this one steps back. */
  quiet: boolean;
  onPoint: (slug: string | undefined) => void;
  onFocus: (slug: string) => void;
  onOpen: (slug: string, tile: HTMLElement) => void;
}

const BETWEEN_RUNS_MS = 1100;

/**
 * One tile of the plane. Pointing at it starts the component afresh, so its entrance plays, and an actor
 * then works it. The component itself is inert here: the tile is one button that opens it for real use.
 */
export function BentoTile({ spec, camera, order, active, quiet, onPoint, onFocus, onOpen }: BentoTileProps) {
  const { slug, name, place, tone, zoom, Demo, play } = spec;
  const tileRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const tile = tileRef.current;
    return tile ? camera.add(slug, tile, place) : undefined;
  }, [camera, slug, place]);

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

  return (
    <div
      ref={tileRef}
      data-bento={slug}
      className="bento-tile absolute"
      data-active={active || undefined}
      data-quiet={quiet || undefined}
      style={{ width: place.w, height: place.h, animationDelay: `${120 + order * 38}ms` }}
    >
      <Tile tone={tone} className="size-full overflow-hidden p-6">
        <div key={run} ref={contentRef} inert style={{ zoom }} className="flex min-h-0 flex-1 flex-col gap-3">
          <Demo />
        </div>
      </Tile>
      <button
        type="button"
        aria-label={`Open ${spacedName(name)}`}
        className="absolute inset-0 cursor-[inherit] rounded-tile outline-none focus-visible:shadow-focus"
        onPointerEnter={(event) => event.pointerType === "mouse" && onPoint(slug)}
        onPointerLeave={(event) => event.pointerType === "mouse" && onPoint(undefined)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && onFocus(slug)}
        onClick={() => tileRef.current && onOpen(slug, tileRef.current)}
      />
      <span
        aria-hidden
        className="bento-name pointer-events-none absolute start-6 -bottom-4 inline-flex h-8 items-center gap-1 rounded-full bg-inverse px-3 text-label-sm text-on-inverse"
      >
        {spacedName(name)}
        <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
      </span>
      <div
        ref={cursorRef}
        // Physical corner: the actor places it with screen coordinates.
        style={{ left: 0, top: 0 }}
        aria-hidden
        className="bento-cursor pointer-events-none absolute"
      >
        <svg viewBox="0 0 24 24" className="size-6">
          <path
            d="M4 3l6.6 17 2.5-7.1L20.2 10.4z"
            className="fill-accent stroke-[#0b0b0d]"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
