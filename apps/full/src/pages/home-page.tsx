import { Button, CodeBlock, Kbd, prefersReducedMotion, Tile, useResolvedTheme } from "diakokit";
import { Move, Search } from "lucide-react";
import { useDeferredValue, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Link } from "react-router";
import { BrandMark } from "../components/brand.tsx";
import { catalogGroups } from "../docs/catalog.ts";
import { BentoTile } from "../home/bento-tile.tsx";
import { brandCss, brandTokens, DEFAULT_BRAND } from "../home/brand-theme.ts";
import { Camera } from "../home/camera.ts";
import { Dock } from "../home/dock.tsx";
import { IntroTile, StudioTile } from "../home/fixed-tiles.tsx";
import { centre } from "../home/layout.ts";
import { ComponentAside, Stage } from "../home/stage.tsx";
import { PLACES, START, TILES } from "../home/tiles.tsx";
import type { Preferences } from "../hooks/use-preferences.ts";
import { SiteSearch } from "../layout/site-search.tsx";
import { withPageTransition } from "../lib/transition.ts";
import { useHydrated } from "../lib/use-hydrated.ts";

const COMPONENT_COUNT = catalogGroups.reduce((sum, [, entries]) => sum + entries.length, 0);
/** From the introduction, on the wide plane. */
const distance = (slug: string) => {
  const places = PLACES.get(slug);
  if (!places) return 0;
  const desk = centre(places.desk);
  return Math.hypot(desk.x - START.desk.x, desk.y - START.desk.y);
};
/** Tiles arrive from the middle outwards. */
const ORDER = new Map(
  [...TILES].sort((a, b) => distance(a.slug) - distance(b.slug)).map((tile, index) => [tile.slug, index]),
);
/** Pointing has to last this long, so crossing the plane does not set every tile off. */
const POINT_MS = 110;
/** The opening performance ends by itself, so a page left open rests. */
const HINT_MS = 9000;
const DRAG_PX = 6;
/** The opening nudge, in screen pixels, once the tiles have arrived. */
const NUDGE_PX = 110;
const NUDGE_AFTER_MS = 1500;
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-240, 0],
  ArrowRight: [240, 0],
  ArrowUp: [0, -240],
  ArrowDown: [0, 240],
};
/** What the opened stage shows: a component's slug, or the theme's CSS. */
const THEME = "theme";

/** The home page is one endless bento of components: point to watch, drag to explore, open to use. */
export function HomePage({ onPreference }: { onPreference: (patch: Partial<Preferences>) => void }) {
  const [camera] = useState(() => new Camera(START));
  const planeRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const pointTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    at: number;
    moved: boolean;
  }>(undefined);
  /** The click that ends a drag must not open a tile. */
  const swallowClick = useRef(false);
  const opener = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>();
  const [open, setOpen] = useState<string>();
  /** A tile that plays by itself for a while once the page has arrived, until the visitor does anything. */
  const [hint, setHint] = useState<string>();
  const [searching, setSearching] = useState(false);
  /** Whether the visitor has moved the plane; until then a touch screen says that it can be. */
  const [explored, setExplored] = useState(false);
  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const theme = useResolvedTheme();
  const tokens = brandTokens(brand, theme === "dark");
  // The server cannot know the visitor's theme: until React runs, the page keeps to what <html> says.
  const hydrated = useHydrated();
  /** The components follow the tiles, built between frames so the page answers at once. */
  const furnished = useDeferredValue(hydrated, false);
  const [arrivedWithHtml] = useState(!hydrated);
  const opened = TILES.find((tile) => tile.slug === open);

  useEffect(() => {
    const plane = planeRef.current;
    if (!plane) return;
    const touch = !window.matchMedia("(hover: hover)").matches;
    // Without a pointer to hover with, the tile in the middle plays.
    const detach = camera.attach(
      plane,
      () => {
        if (!touch) return;
        const middle = camera.nearest();
        // The introduction has nothing to play.
        setActive(TILES.some(({ slug }) => slug === middle) ? middle : undefined);
      },
      arrivedWithHtml,
    );
    const onResize = () => camera.resize();
    window.addEventListener("resize", onResize);
    return () => {
      detach();
      window.removeEventListener("resize", onResize);
      clearTimeout(pointTimer.current);
    };
  }, [camera, arrivedWithHtml]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || open || searching) return;
    // Not passive: the page itself must not scroll or go back in history.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.ctrlKey) return;
      const unit = event.deltaMode === 1 ? 32 : 1;
      const [dx, dy] = event.shiftKey && !event.deltaX ? [event.deltaY, 0] : [event.deltaX, event.deltaY];
      camera.pan(dx * unit, dy * unit);
    };
    const onKey = (event: KeyboardEvent) => {
      const step = ARROWS[event.key];
      if (
        !step ||
        (event.target instanceof Element && event.target.closest("input, [role=slider], [data-direct]"))
      )
        return;
      event.preventDefault();
      camera.pan(...step);
    };
    view.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      view.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [camera, open, searching]);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    // A pointer that rested on a tile before the page ran has sent no event since.
    const under = document.querySelector<HTMLElement>("[data-bento]:hover")?.dataset.bento;
    let end: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(
      () => {
        setHint(under ?? "wave-bars");
        end = setTimeout(() => setHint(undefined), HINT_MS);
      },
      under ? POINT_MS : 1900,
    );
    const stop = () => {
      clearTimeout(start);
      clearTimeout(end);
      setHint(undefined);
    };
    const events = ["pointerdown", "wheel", "keydown"] as const;
    for (const name of events) window.addEventListener(name, stop, { once: true, passive: true });
    return () => {
      clearTimeout(start);
      clearTimeout(end);
      for (const name of events) window.removeEventListener(name, stop);
    };
  }, []);

  // On a touch screen the plane moves aside once and comes back, which shows that it can be dragged.
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(hover: hover)").matches) return;
    let away = false;
    const back = () => {
      if (away) camera.pan(-NUDGE_PX, 0);
      away = false;
    };
    let timer = setTimeout(() => {
      away = true;
      camera.pan(NUDGE_PX, 0);
      timer = setTimeout(back, 520);
    }, NUDGE_AFTER_MS);
    const stop = () => {
      clearTimeout(timer);
      back();
    };
    window.addEventListener("pointerdown", stop, { once: true, passive: true });
    return () => {
      stop();
      window.removeEventListener("pointerdown", stop);
    };
  }, [camera]);

  const point = (slug: string | undefined) => {
    clearTimeout(pointTimer.current);
    if (drag.current?.moved) return;
    pointTimer.current = setTimeout(() => {
      if (slug) setHint(undefined);
      setActive(slug);
    }, POINT_MS);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isTrusted || event.button !== 0) return;
    swallowClick.current = false;
    if (event.target instanceof Element && event.target.closest("[data-direct]")) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      vx: 0,
      vy: 0,
      at: event.timeStamp,
      moved: false,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const now = drag.current;
    if (!event.isTrusted || !now || now.id !== event.pointerId) return;
    const dx = event.clientX - now.x;
    const dy = event.clientY - now.y;
    if (!now.moved) {
      if (Math.hypot(dx, dy) < DRAG_PX) return;
      now.moved = true;
      setExplored(true);
      clearTimeout(pointTimer.current);
      setActive(undefined);
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "";
      camera.hold(true);
    }
    const dt = Math.max(1, event.timeStamp - now.at);
    drag.current = {
      ...now,
      x: event.clientX,
      y: event.clientY,
      vx: 0.7 * (dx / dt) + 0.3 * now.vx,
      vy: 0.7 * (dy / dt) + 0.3 * now.vy,
      at: event.timeStamp,
    };
    camera.pan(-dx, -dy);
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const now = drag.current;
    if (!event.isTrusted || !now || now.id !== event.pointerId) return;
    drag.current = undefined;
    delete event.currentTarget.dataset.dragging;
    if (!now.moved) return;
    camera.hold(false);
    swallowClick.current = event.type === "pointerup";
    // A flick keeps going; a drag held still before release stays where it is.
    if (!prefersReducedMotion() && event.timeStamp - now.at < 60) camera.pan(-now.vx * 260, -now.vy * 260);
  };

  /** The tile (or the button) and the stage share one name for the moment of the change, so one becomes the other. */
  const openStage = (id: string, from: HTMLElement) => {
    clearTimeout(pointTimer.current);
    opener.current = from;
    from.style.viewTransitionName = "stage";
    void withPageTransition(() => {
      from.style.viewTransitionName = "";
      setActive(undefined);
      setOpen(id);
    });
  };
  const closeStage = () => {
    const back =
      open && open !== THEME ? document.querySelector<HTMLElement>(`[data-bento="${open}"]`) : opener.current;
    void withPageTransition(() => {
      setOpen(undefined);
      if (back) back.style.viewTransitionName = "stage";
    }).then(() => {
      if (back) back.style.viewTransitionName = "";
      (back?.querySelector<HTMLElement>(":scope > button") ?? back)?.focus({ preventScroll: true });
    });
  };
  const step = (by: 1 | -1) => {
    const index = TILES.findIndex((tile) => tile.slug === open);
    const next = TILES.at((index + by) % TILES.length);
    if (!next) return;
    camera.flyTo(next.slug);
    setOpen(next.slug);
  };

  return (
    <div
      data-theme={hydrated ? theme : undefined}
      data-panel={hydrated ? "home" : undefined}
      style={hydrated ? (tokens as CSSProperties) : undefined}
      className="fixed inset-0 overflow-hidden bg-canvas text-primary"
    >
      <main
        ref={viewRef}
        inert={Boolean(open)}
        className="home-view absolute inset-0"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(event) => {
          if (!swallowClick.current || !event.isTrusted) return;
          swallowClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        // Focusing a tile must not scroll the clipped view; the camera brings it in instead.
        onScroll={(event) => event.currentTarget.scrollTo(0, 0)}
      >
        <div
          ref={planeRef}
          className="home-plane absolute will-change-transform"
          style={
            {
              "--desk-at-x": `${START.desk.x}px`,
              "--desk-at-y": `${START.desk.y}px`,
              "--phone-at-x": `${START.phone.x}px`,
              "--phone-at-y": `${START.phone.y}px`,
            } as CSSProperties
          }
        >
          <IntroTile camera={camera} quiet={active !== undefined} count={COMPONENT_COUNT} />
          <StudioTile
            camera={camera}
            quiet={active !== undefined}
            brand={brand}
            onChange={setBrand}
            onShowCss={() => {
              const button = document.activeElement;
              if (button instanceof HTMLElement) openStage(THEME, button);
            }}
          />
          {TILES.map((spec) => (
            <BentoTile
              key={spec.slug}
              spec={spec}
              camera={camera}
              furnished={furnished}
              order={ORDER.get(spec.slug) ?? 0}
              active={(active ?? hint) === spec.slug && !open && !searching}
              quiet={active !== undefined && active !== spec.slug}
              onPoint={point}
              onFocus={(slug) => {
                camera.flyTo(slug);
                setActive(slug);
              }}
              onOpen={openStage}
            />
          ))}
        </div>
        <div aria-hidden className="home-grip absolute inset-0 hidden cursor-grabbing" />
      </main>
      {!open && !explored && (
        <p
          aria-hidden
          className="home-drag pointer-events-none fixed inset-x-0 bottom-24 z-(--z-sticky) mx-auto hidden w-fit items-center gap-2 rounded-full bg-inverse px-4 py-2 text-label text-on-inverse shadow-lg [@media(hover:none)_and_(height>=480px)]:flex"
        >
          <Move className="size-(--icon-md) stroke-[1.5]" />
          Drag any way
        </p>
      )}
      {!open && (
        <Dock onTheme={(next) => onPreference({ theme: next })}>
          <button
            type="button"
            aria-label="Back to the start"
            onClick={() => camera.flyTo("intro")}
            className="rounded-full p-1 outline-none focus-visible:shadow-focus"
          >
            <BrandMark />
          </button>
          <button
            type="button"
            onClick={() => setSearching(true)}
            className="flex h-(--control-md) items-center gap-3 rounded-full bg-sunken px-4 text-label text-secondary outline-none hover:text-primary focus-visible:shadow-focus sm:min-w-56"
          >
            <Search aria-hidden className="size-(--icon-md) stroke-[1.5]" />
            <span className="flex-1 text-start max-sm:sr-only">Find a component</span>
            <span className="max-sm:hidden">
              <Kbd keys={["Mod", "K"]} />
            </span>
          </button>
          <Button
            variant="ghost"
            className="max-sm:px-3"
            render={<Link to="/components" prefetch="intent" viewTransition />}
          >
            See all {COMPONENT_COUNT}
          </Button>
          <Button
            variant="ghost"
            aria-label="Get started"
            className="max-sm:px-3"
            render={<Link to="/docs/start" prefetch="intent" viewTransition />}
          >
            <span className="max-sm:hidden">Get started</span>
            <span className="sm:hidden">Start</span>
          </Button>
        </Dock>
      )}
      {opened && (
        <Stage
          key={opened.slug}
          title={opened.name}
          onClose={closeStage}
          onStep={step}
          aside={<ComponentAside spec={opened} />}
        >
          <Tile tone={opened.tone} className="flex-1 p-6 sm:p-10">
            {/* Room to spare: the demo grows with it, never below its tile's own zoom. */}
            <div className="flex min-h-0 flex-1 flex-col gap-3 sm:[zoom:1.2]">
              <opened.Demo />
            </div>
          </Tile>
        </Stage>
      )}
      {open === THEME && (
        <Stage
          title="Your theme"
          onClose={closeStage}
          aside={
            <div className="flex flex-col gap-3">
              <h2 className="text-h1">Your theme</h2>
              <p className="text-body text-secondary">
                Paste this after the Diako stylesheet, then set <code>data-panel=&quot;my-brand&quot;</code>{" "}
                on the page&apos;s html element.
              </p>
            </div>
          }
        >
          <CodeBlock wrap language="css" title="theme.css" code={brandCss(tokens)} aria-label="Theme CSS" />
        </Stage>
      )}
      <SiteSearch
        open={searching}
        onOpenChange={setSearching}
        onComponent={(slug) => {
          if (!camera.flyTo(slug)) return false;
          setActive(slug);
          // Once the palette has given focus back, hand it to the tile, so Enter opens what was found.
          setTimeout(
            () =>
              document
                .querySelector<HTMLElement>(`[data-bento="${slug}"] > button`)
                ?.focus({ preventScroll: true }),
            300,
          );
          return true;
        }}
      />
    </div>
  );
}
