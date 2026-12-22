import type { TileTone } from "diakokit";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Spot } from "./pack.ts";

export interface MapMark extends Spot {
  id: string;
  label: string;
  /** Set for a family's sign. */
  tone?: TileTone;
}

interface MinimapProps {
  marks: MapMark[];
  columns: number;
  rows: number;
  /** Page pixels per row, and where the wall starts on the page. */
  pitch: number;
  top: number;
  active: string | undefined;
  onPoint: (id: string | undefined) => void;
}

/** Widest the map gets, so it stays beside the wall on a very wide screen. */
const WIDEST = 80;
const SIGN: Partial<Record<TileTone, string>> = {
  ink: "bg-inverse",
  brand: "bg-brand",
  accent: "bg-accent",
};

/** The whole wall at a glance: every tile as a small block. Press or drag to travel, point to see a name. */
export function Minimap({ marks, columns, rows, pitch, top, active, onPoint }: MinimapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState<MapMark>();
  const [room, setRoom] = useState(600);
  const column = Math.min(9, WIDEST / columns);
  const unit = Math.min(8, room / Math.max(1, rows));

  useEffect(() => {
    const measure = () => setRoom(window.innerHeight - 190);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // The frame follows the page on every scroll without rendering.
  useEffect(() => {
    const follow = () => {
      const frame = frameRef.current;
      if (!frame) return;
      const from = Math.max(0, (window.scrollY - top) / pitch);
      const to = Math.min(rows, (window.scrollY + window.innerHeight - top) / pitch);
      frame.style.translate = `0 ${from * unit}px`;
      frame.style.height = `${Math.max(0, to - from) * unit}px`;
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [pitch, rows, top, unit]);

  const at = (event: PointerEvent) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return undefined;
    const x = (event.clientX - box.left) / column;
    const y = (event.clientY - box.top) / unit;
    return {
      y,
      mark: marks.find((mark) => x >= mark.x && x < mark.x + mark.w && y >= mark.y && y < mark.y + mark.h),
    };
  };
  const travel = (y: number, behavior: ScrollBehavior) =>
    window.scrollTo({ top: top + y * pitch - window.innerHeight / 2, behavior });

  return (
    <div
      // The families menu and the page itself do the same for keyboards.
      aria-hidden
      className="fixed end-5 top-1/2 z-(--z-sticky) hidden -translate-y-1/2 rounded-card border border-subtle bg-raised p-2.5 shadow-md lg:block"
    >
      <div
        ref={ref}
        className="relative cursor-pointer touch-none"
        style={{ width: columns * column, height: rows * unit }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          const spot = at(event);
          if (!spot) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          travel(spot.mark ? spot.mark.y + spot.mark.h / 2 : spot.y, "smooth");
        }}
        onPointerMove={(event) => {
          const spot = at(event);
          if (!spot) return;
          if (event.buttons === 1 && event.currentTarget.hasPointerCapture(event.pointerId)) {
            if (Math.abs(event.movementY) > 0) travel(spot.y, "instant");
          }
          if (spot.mark?.id !== over?.id) {
            setOver(spot.mark);
            onPoint(spot.mark?.tone ? undefined : spot.mark?.id);
          }
        }}
        onPointerLeave={() => {
          setOver(undefined);
          onPoint(undefined);
        }}
      >
        {marks.map((mark) => (
          <span
            key={mark.id}
            className={`map-mark absolute rounded-[2px] ${
              mark.id === active || mark.id === over?.id
                ? "bg-brand"
                : ((mark.tone && SIGN[mark.tone]) ?? "bg-strong opacity-40")
            }`}
            style={{
              left: 0,
              top: 0,
              translate: `${mark.x * column}px ${mark.y * unit}px`,
              width: mark.w * column - 1.5,
              height: Math.max(2, mark.h * unit - 1.5),
            }}
          />
        ))}
        <div
          ref={frameRef}
          className="pointer-events-none absolute -inset-x-1 rounded-[6px] border-2 border-inverse"
          style={{ top: 0 }}
        />
        {over && (
          <span
            className="pointer-events-none absolute end-full me-5 -translate-y-1/2 rounded-full bg-inverse px-3 py-1.5 text-label-sm whitespace-nowrap text-on-inverse"
            style={{ top: (over.y + over.h / 2) * unit }}
          >
            {over.label}
          </span>
        )}
      </div>
    </div>
  );
}
