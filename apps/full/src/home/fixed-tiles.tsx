import { CopyButton, Slider, SwatchPicker, Tile } from "diakokit";
import { useEffect, useRef, type ReactNode } from "react";
import { createCommand, useManager } from "../lib/package-manager.ts";
import { withWave } from "../lib/transition.ts";
import { COLOURS, FULL_ROUND, type Brand } from "./brand-theme.ts";
import type { Camera } from "./camera.ts";
import type { Placement } from "./layout.ts";
import { LivelyTitle } from "./lively-title.tsx";
import { INTRO, openingPlace, STUDIO } from "./tiles.tsx";

interface PlacedProps {
  id: string;
  camera: Camera;
  place: Placement;
  order: number;
  quiet: boolean;
  children: ReactNode;
}

function Placed({ id, camera, place, order, quiet, children }: PlacedProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? camera.add(id, ref.current, place) : undefined), [camera, id, place]);
  return (
    <div
      ref={ref}
      className="bento-tile absolute"
      data-quiet={quiet || undefined}
      style={{
        ...openingPlace(place),
        animationDelay: `${order * 38}ms`,
      }}
    >
      {children}
    </div>
  );
}

/** What Diako UI is, as a tile among the others. */
export function IntroTile({ camera, quiet, count }: { camera: Camera; quiet: boolean; count: number }) {
  const [manager] = useManager();
  return (
    <Placed id="intro" camera={camera} place={INTRO} order={0} quiet={quiet}>
      <Tile tone="accent" className="size-full justify-between p-8 max-sm:px-[84px] max-sm:py-12">
        <h1 className="text-h3 max-sm:text-[30px] max-sm:leading-tight">Diako UI, a React kit for panels</h1>
        <LivelyTitle
          as="h2"
          text="Point at anything"
          className="text-[104px] leading-[0.92] font-medium tracking-[-0.05em] text-balance max-sm:text-[104px] [@media(hover:none)]:hidden"
        />
        <LivelyTitle
          as="h2"
          text="Tap anything"
          className="text-[104px] leading-[0.92] font-medium tracking-[-0.05em] text-balance max-sm:text-[104px] [@media(hover:hover)]:hidden"
        />
        <div className="flex items-end justify-between gap-6">
          <p className="max-w-80 text-body-lg max-sm:max-w-none max-sm:text-[28px] max-sm:leading-snug">
            {count} components that show you what they do. Drag to look around, open one to use it.
          </p>
          <div data-direct className="shrink-0 [--copy-value-bg:transparent] max-sm:hidden">
            <CopyButton showValue value={createCommand(manager)} label="Copy command" />
          </div>
        </div>
      </Tile>
    </Placed>
  );
}

interface StudioTileProps {
  camera: Camera;
  quiet: boolean;
  brand: Brand;
  onChange: (brand: Brand) => void;
  onShowCss: () => void;
}

/** Colour and corners for the whole plane. The one tile whose controls work in place. */
export function StudioTile({ camera, quiet, brand, onChange, onShowCss }: StudioTileProps) {
  return (
    <Placed id="studio" camera={camera} place={STUDIO} order={2} quiet={quiet}>
      <Tile className="size-full justify-between p-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-h2">Paint the page</h2>
          <p className="text-body text-secondary">Every tile reads the same design tokens.</p>
        </div>
        <div data-direct className="flex flex-col gap-7">
          <SwatchPicker
            aria-label="Brand colour"
            className="justify-between gap-3 [&>label]:size-11"
            options={COLOURS}
            value={brand.token}
            onValueChange={(token) => withWave(() => onChange({ ...brand, token }))}
          />
          <Slider
            label="Corners"
            aria-label="Corners"
            min={0}
            max={FULL_ROUND}
            step={2}
            value={brand.corner}
            onValueChange={(value) =>
              onChange({ ...brand, corner: typeof value === "number" ? value : value[0] })
            }
            formatValue={(value) => (value === 0 ? "Square" : value >= FULL_ROUND ? "Round" : `${value}px`)}
          />
          <button
            type="button"
            onClick={onShowCss}
            className="self-start rounded-control text-label text-link underline-offset-4 outline-none hover:underline focus-visible:shadow-focus"
          >
            Get this theme as CSS
          </button>
        </div>
      </Tile>
    </Placed>
  );
}
