import { Tile } from "diakokit";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { spacedName } from "../lib/names.ts";
import type { Camera } from "./camera.ts";
import { GhostCursor } from "./ghost-cursor.tsx";
import { Living } from "./living.tsx";
import { openingStyle, PLACES, type TileSpec } from "./tiles.tsx";

interface BentoTileProps {
  spec: TileSpec;
  camera: Camera;
  /** Whether the component itself is there yet; the server's HTML has the tile and its name. */
  furnished: boolean;
  /** Order of arrival when the page opens. */
  order: number;
  active: boolean;
  /** Another tile is playing; this one steps back. */
  quiet: boolean;
  onPoint: (slug: string | undefined) => void;
  onFocus: (slug: string) => void;
  onOpen: (slug: string, tile: HTMLElement) => void;
}

/**
 * One tile of the plane. While it is pointed at, an actor works the component. The component itself is inert here: the tile is one button that opens it for real use.
 */
export function BentoTile({
  spec,
  camera,
  furnished,
  order,
  active,
  quiet,
  onPoint,
  onFocus,
  onOpen,
}: BentoTileProps) {
  const { slug, name, place, tone, zoom, Demo, play } = spec;
  const tileRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tile = tileRef.current;
    const places = PLACES.get(slug);
    return tile && places ? camera.add(slug, tile, places) : undefined;
  }, [camera, slug]);

  return (
    <div
      ref={tileRef}
      data-bento={slug}
      className="bento-tile absolute"
      data-active={active || undefined}
      data-quiet={quiet || undefined}
      style={openingStyle(slug, order + 3)}
    >
      <Tile tone={tone} className="size-full overflow-hidden p-6">
        {furnished && (
          <div className="wall-content nests-none flex min-h-0 flex-1">
            <Living
              active={active}
              play={play}
              cursorRef={cursorRef}
              // A phone's tile is two cells wide: what was enlarged for a wider one keeps its own size there.
              style={
                { "--zoom": zoom ?? 1, "--zoom-phone": place.w > 364 ? 1 : (zoom ?? 1) } as CSSProperties
              }
              className="flex-col gap-3 [zoom:var(--zoom)] phone:[zoom:var(--zoom-phone)]"
            >
              <Demo />
            </Living>
          </div>
        )}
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
      <GhostCursor ref={cursorRef} />
    </div>
  );
}
