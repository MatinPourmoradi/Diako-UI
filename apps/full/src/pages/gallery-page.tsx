import { Button, DropdownMenu, Input, prefersReducedMotion, Tile } from "diakokit";
import { ChevronUp, Search } from "lucide-react";
import {
  startTransition,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useSearchParams } from "react-router";
import { BrandMark } from "../components/brand.tsx";
import { ALL_ITEMS, FAMILIES } from "../gallery/families.ts";
import { GalleryTile } from "../gallery/gallery-tile.tsx";
import { Minimap, type MapMark } from "../gallery/minimap.tsx";
import { arrange, columnsFor, GAP, HEADING, PITCH, signId, wallPlan } from "../gallery/arrange.ts";
import { boxStyle, type Spot } from "../gallery/pack.ts";
import { scrolledWithin } from "../gallery/scrolling.ts";
import { Dock } from "../home/dock.tsx";
import { LivelyTitle } from "../home/lively-title.tsx";
import { ComponentAside, Stage } from "../home/stage.tsx";
import type { Preferences } from "../hooks/use-preferences.ts";
import { spacedName } from "../lib/names.ts";
import { withPageTransition } from "../lib/transition.ts";
import { useHydrated } from "../lib/use-hydrated.ts";

/** Rows above and below the screen that take part in what happens on it. */
const SPARE = 1;
/** Rows whose components are built first. */
const AHEAD = 4;
const POINT_MS = 110;

/** Every component on one wall. It rearranges itself around a search; the map shows where you are. */
export function GalleryPage({ onPreference }: { onPreference: (patch: Partial<Preferences>) => void }) {
  const wallRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const pointTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openerRef = useRef<HTMLElement>(null);
  const [params, setParams] = useSearchParams();
  // The ready-made page is the whole wall; a search in the address applies once the page runs.
  const hydrated = useHydrated();
  const address = params.get("q") ?? "";
  /** What was typed, until the address has it: the router takes a moment, and fast typing would lose letters. */
  const [typed, setTyped] = useState<string>();
  if (typed === address) setTyped(undefined);
  const query = hydrated ? (typed ?? address) : "";
  const shownQuery = useDeferredValue(query);
  const [width, setWidth] = useState(0);
  const [top, setTop] = useState(0);
  /** First and last row on screen. */
  const [view, setView] = useState<[number, number]>([0, 6]);
  const [active, setActive] = useState<string>();
  const [open, setOpen] = useState<string>();

  const placed = width > 0;
  const columns = columnsFor(width);
  const cell = (width - GAP * (columns - 1)) / columns;
  const layout = useMemo(() => arrange(shownQuery, columns), [shownQuery, columns]);
  const searching = shownQuery.trim() !== "";
  const found = searching ? layout.spots.size : ALL_ITEMS.length;
  const opened = ALL_ITEMS.find((item) => item.slug === open);

  useLayoutEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const measure = () => {
      setWidth(wall.clientWidth);
      setTop(wall.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wall);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const look = () => {
      const from = Math.floor((window.scrollY - top) / PITCH);
      const to = Math.ceil((window.scrollY + window.innerHeight - top) / PITCH);
      // New tiles are built between frames, so the scroll never waits for them.
      startTransition(() => setView((now) => (now[0] === from && now[1] === to ? now : [from, to])));
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
    };
  }, [top]);

  // Without a pointer to hover with, the tile in the middle plays once the page rests.
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches || open) return;
    const middle = () => {
      const tile = document
        .elementsFromPoint(window.innerWidth / 2, window.innerHeight * 0.42)
        .map((element) => element.closest<HTMLElement>("[data-piece]"))
        .find(Boolean);
      setActive(tile?.dataset.piece);
    };
    const first = setTimeout(middle, 900);
    window.addEventListener("scrollend", middle);
    return () => {
      clearTimeout(first);
      window.removeEventListener("scrollend", middle);
    };
  }, [open, layout]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof Element && event.target.closest("input, textarea");
      if (
        (event.key === "/" && !typing) ||
        (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey))
      ) {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // A pointer that rested on a tile before the page ran has sent no event since.
    const under = document.querySelector<HTMLElement>("[data-piece]:hover");
    if (under) pointTimer.current = setTimeout(() => setActive(under.dataset.piece), POINT_MS);
    return () => clearTimeout(pointTimer.current);
  }, []);

  const [point] = useState(() => (slug: string | undefined) => {
    clearTimeout(pointTimer.current);
    // Tiles that pass under the pointer while the page scrolls are not pointed at.
    const settle = () => {
      if (scrolledWithin(POINT_MS)) pointTimer.current = setTimeout(settle, POINT_MS);
      else setActive(slug);
    };
    pointTimer.current = setTimeout(settle, POINT_MS);
  });
  const [openStage] = useState(() => (slug: string, tile: HTMLElement) => {
    clearTimeout(pointTimer.current);
    openerRef.current = tile;
    tile.style.viewTransitionName = "stage";
    void withPageTransition(() => {
      tile.style.viewTransitionName = "";
      setActive(undefined);
      setOpen(slug);
    });
  });

  const search = (value: string) => {
    setActive(undefined);
    setTyped(value);
    setParams(value ? { q: value } : {}, { replace: true, preventScrollReset: true });
    window.scrollTo({ top: 0 });
  };
  const scrollToRow = (row: number) =>
    window.scrollTo({
      top: Math.max(0, top + row * PITCH - GAP),
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  const tileOf = (slug: string) => document.querySelector<HTMLElement>(`[data-piece="${slug}"]`);
  const closeStage = () => {
    const back = open ? tileOf(open) : null;
    void withPageTransition(() => {
      setOpen(undefined);
      if (back) back.style.viewTransitionName = "stage";
    }).then(() => {
      if (!back) return;
      back.style.viewTransitionName = "";
      back.querySelector<HTMLElement>(":scope > a")?.focus({ preventScroll: true });
    });
  };
  const step = (by: 1 | -1) => {
    const shown = ALL_ITEMS.filter((item) => layout.spots.has(item.slug));
    const next = shown.at((shown.findIndex((item) => item.slug === open) + by) % shown.length);
    if (!next) return;
    setOpen(next.slug);
    const spot = layout.spots.get(next.slug);
    // The wall follows behind the stage, so closing lands on the right tile.
    if (spot) window.scrollTo({ top: top + (spot.y + spot.h / 2) * PITCH - window.innerHeight / 2 });
  };

  const near = ({ y, h }: Spot, spare = SPARE) => y + h >= view[0] - spare && y <= view[1] + spare;
  /** Where a tile was before the search left it out, so it fades in place. */
  const home = useMemo(() => arrange("", columns).spots, [columns]);
  /** Pixel boxes keep their identity between renders, so pointing at one tile leaves the others alone. */
  const boxes = useMemo(() => {
    const all = new Map<string, Spot>();
    for (const [id, { x, y, w, h }] of [...home, ...layout.spots])
      all.set(id, {
        x: x * (cell + GAP),
        y: y * PITCH,
        w: w * cell + (w - 1) * GAP,
        h: h * PITCH - GAP,
      });
    return all;
  }, [home, layout, cell]);
  const family = FAMILIES.findLast(
    ({ name }) => (layout.spots.get(signId(name))?.y ?? Number.POSITIVE_INFINITY) <= view[0] + 1,
  );

  const marks: MapMark[] = [...layout.spots].map(([id, spot]) => {
    const sign = FAMILIES.find(({ name }) => signId(name) === id);
    return id === HEADING
      ? { ...spot, id, label: "Top", tone: "accent" }
      : sign
        ? { ...spot, id, label: sign.name, tone: sign.tone }
        : { ...spot, id, label: spacedName(ALL_ITEMS.find((item) => item.slug === id)?.name ?? id) };
  });

  const sign = (
    id: string,
    tone: (typeof FAMILIES)[number]["tone"],
    title: string,
    note: ReactNode,
    first = false,
  ) => {
    const spot = layout.spots.get(id) ?? home.get(id);
    const box = boxes.get(id);
    if (!spot || !box) return null;
    const hidden = !layout.spots.has(id);
    return (
      <div
        key={id}
        data-spot={id}
        data-hidden={hidden || undefined}
        data-quiet={(active !== undefined && near(spot)) || undefined}
        inert={hidden}
        style={{ left: 0, top: 0, ...(placed ? boxStyle(box) : undefined) }}
        className="wall-tile bento-tile absolute"
      >
        <Tile tone={tone} className="size-full justify-between p-6">
          <LivelyTitle
            as={first ? "h1" : "h2"}
            text={title}
            className={
              first
                ? "text-[clamp(56px,7vw,104px)] leading-[0.92] font-medium tracking-[-0.05em]"
                : "text-[clamp(40px,4.4vw,64px)] leading-[0.95] font-medium tracking-[-0.045em]"
            }
          />
          <p className={first ? "max-w-96 text-body-lg" : "text-body"}>{note}</p>
        </Tile>
      </div>
    );
  };

  return (
    <>
      <main inert={Boolean(open)} className="min-h-dvh bg-canvas p-3 pb-28 lg:pe-36">
        <p className="sr-only" role="status">
          {searching ? `${found} components found` : ""}
        </p>
        <div className="[container:wall/inline-size]">
          <div
            ref={wallRef}
            data-searching={searching || undefined}
            className="wall relative"
            // Unset until the width is known: the height then lands at once and only a search animates it.
            style={{ height: placed ? layout.rows * PITCH : undefined }}
          >
            {!placed && <style dangerouslySetInnerHTML={{ __html: wallPlan() }} />}
            <>
              {sign(
                HEADING,
                "accent",
                `All ${ALL_ITEMS.length} of them`,
                <>
                  <span className="[@media(hover:none)]:hidden">Point at one to see it work. </span>
                  Open one to use it yourself.
                </>,
                true,
              )}
              {FAMILIES.map(({ name, tone, line, items }) => [
                sign(signId(name), tone, name, line),
                ...items.map((item) => {
                  const spot = layout.spots.get(item.slug) ?? home.get(item.slug);
                  const box = boxes.get(item.slug);
                  return (
                    spot &&
                    box && (
                      <GalleryTile
                        key={item.slug}
                        item={item}
                        box={placed ? box : undefined}
                        placed={placed && layout.spots.has(item.slug)}
                        near={near(spot, AHEAD)}
                        hidden={!layout.spots.has(item.slug)}
                        active={active === item.slug && !open}
                        // Only what can be seen dims: a hundred fading tiles would cost every frame.
                        quiet={active !== undefined && active !== item.slug && near(spot)}
                        onPoint={point}
                        onOpen={openStage}
                      />
                    )
                  );
                }),
              ])}
            </>
            {searching && found === 0 && (
              <Tile className="h-92 items-start justify-between p-8">
                <p className="text-h1">Nothing here answers to “{query.trim()}”.</p>
                <Button variant="soft" onClick={() => search("")}>
                  Show everything again
                </Button>
              </Tile>
            )}
          </div>
        </div>
      </main>

      {!open && (
        <>
          {placed && layout.rows > 8 && (
            <Minimap
              marks={marks}
              columns={columns}
              rows={layout.rows}
              pitch={PITCH}
              top={top}
              active={active}
              onPoint={point}
            />
          )}
          <Dock onTheme={(next) => onPreference({ theme: next })}>
            <Link
              to="/"
              prefetch="intent"
              viewTransition
              aria-label="Diako UI home"
              className="shrink-0 rounded-full p-1 outline-none focus-visible:shadow-focus"
            >
              <BrandMark />
            </Link>
            <Input
              ref={searchRef}
              variant="soft"
              radius="full"
              aria-label="Find a component"
              placeholder="Find a component"
              leadingIcon={<Search />}
              clearable
              value={query}
              onChange={(event) => search(event.target.value)}
              onClear={() => search("")}
              onKeyDown={(event) => {
                if (event.key === "Escape") search("");
              }}
              className="min-w-0 sm:w-64"
            />
            <DropdownMenu
              align="end"
              trigger={
                <Button
                  variant="ghost"
                  trailingIcon={<ChevronUp />}
                  className="justify-between max-sm:px-3 sm:min-w-40"
                >
                  {searching ? `${found} found` : (family?.name ?? "Families")}
                </Button>
              }
              items={FAMILIES.map(({ name, items }) => ({
                label: name,
                shortcut: String(items.length),
                onSelect: () => {
                  if (searching) search("");
                  // The closing menu hands focus back, which would stop a scroll already under way: go once it is gone.
                  const go = () => {
                    if (document.querySelector("[role=menu]")) requestAnimationFrame(go);
                    else scrollToRow(home.get(signId(name))?.y ?? 0);
                  };
                  requestAnimationFrame(go);
                },
              }))}
            />
          </Dock>
        </>
      )}

      {opened && (
        <Stage
          key={opened.slug}
          title={opened.name}
          onClose={closeStage}
          onStep={found > 1 ? step : undefined}
          aside={<ComponentAside spec={opened} />}
        >
          <Tile tone={opened.tone} className="flex-1 p-6 sm:p-10">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
              <opened.Demo />
            </div>
          </Tile>
        </Stage>
      )}
    </>
  );
}
