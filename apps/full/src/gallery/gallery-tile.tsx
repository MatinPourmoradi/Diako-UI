import { OverlayContainer, Tile } from "diakokit";
import { ArrowUpRight } from "lucide-react";
import { memo, useRef } from "react";
import { Link } from "react-router";
import { GhostCursor } from "../home/ghost-cursor.tsx";
import { Living } from "../home/living.tsx";
import { spacedName } from "../lib/names.ts";
import { useBuilt } from "./build-ahead.ts";
import type { WallItem } from "./families.ts";
import { boxStyle, type Spot } from "./pack.ts";

interface GalleryTileProps {
  item: WallItem;
  /** Place and size in pixels; without it the style sheet of the ready-made page decides (arrange.ts). */
  box: Spot | undefined;
  /** On the wall now, so its component is to be built. */
  placed: boolean;
  /** Close to the screen: it is built before the others. */
  near: boolean;
  /** Left out by the search: it steps back and disappears. */
  hidden: boolean;
  active: boolean;
  quiet: boolean;
  onPoint: (slug: string | undefined) => void;
  onOpen: (slug: string, tile: HTMLElement) => void;
}

/** One component on the wall. It plays while pointed at; pressing it opens it for real use. */
export const GalleryTile = memo(function GalleryTile({
  item,
  box,
  placed,
  near,
  hidden,
  active,
  quiet,
  onPoint,
  onOpen,
}: GalleryTileProps) {
  const { slug, name, tone, zoom, top, Demo, play } = item;
  const tileRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const live = useBuilt(placed, near);

  return (
    <div
      ref={tileRef}
      data-piece={slug}
      data-spot={slug}
      data-active={active || undefined}
      data-quiet={quiet || undefined}
      data-hidden={hidden || undefined}
      inert={hidden}
      // Physical corner: `translate` places it.
      style={{ left: 0, top: 0, ...(box && boxStyle(box)) }}
      className="wall-tile bento-tile absolute"
    >
      <Tile tone={tone} className="size-full overflow-hidden p-0">
        {live && (
          <div className="wall-content nests-none flex min-h-0 flex-1">
            <Living active={active && !hidden} play={play} cursorRef={cursorRef}>
              <OverlayContainer className="flex min-w-0 flex-1">
                <div
                  style={{ zoom }}
                  className={`flex min-w-0 flex-1 flex-col gap-3 px-6 pt-6 pb-11 ${top ? "" : "justify-center"}`}
                >
                  <Demo />
                </div>
              </OverlayContainer>
            </Living>
          </div>
        )}
        <span
          aria-hidden
          className="wall-name pointer-events-none absolute start-6 bottom-4 z-1 inline-flex items-center gap-1 text-label-sm"
        >
          {spacedName(name)}
          <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
        </span>
      </Tile>
      <Link
        to={`/components/${slug}`}
        draggable={false}
        aria-label={spacedName(name)}
        className="absolute inset-0 rounded-tile outline-none focus-visible:shadow-focus"
        onPointerEnter={(event) => event.pointerType === "mouse" && onPoint(slug)}
        onPointerLeave={(event) => event.pointerType === "mouse" && onPoint(undefined)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && onPoint(slug)}
        onBlur={() => onPoint(undefined)}
        onClick={(event) => {
          // A plain press opens it here; a new tab gets the docs page.
          if (event.metaKey || event.ctrlKey || event.shiftKey || !tileRef.current) return;
          event.preventDefault();
          onOpen(slug, tileRef.current);
        }}
      />
      {live && <GhostCursor ref={cursorRef} />}
    </div>
  );
});
