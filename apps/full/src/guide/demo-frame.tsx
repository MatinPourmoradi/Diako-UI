import { Button } from "diakokit";
import { MousePointerClick } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDemoPath } from "../lib/use-demo-path.ts";

/** Screens the panel is drawn for before it is scaled into the frame. */
const DESKTOP = 1280;
const PHONE = 390;
/** No scrolling for this long counts as a rest. */
const REST_MS = 200;

/** The whole demo panel, running, in a frame. It takes the wheel and the keyboard only after a press. */
export function DemoFrame() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ width: number; height: number }>();
  /** The frame has come close to the screen; the browser's own lazy loading begins thousands of pixels early. */
  const [near, setNear] = useState(false);
  const [inUse, setInUse] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const path = useDemoPath();

  useEffect(() => {
    if (!boxRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setBox({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(boxRef.current);
    let resting: ReturnType<typeof setTimeout> | undefined;
    const settle = () => {
      clearTimeout(resting);
      resting = setTimeout(() => {
        window.removeEventListener("scroll", settle);
        setNear(true);
      }, REST_MS);
    };
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        approach.disconnect();
        // It starts once the scroll rests: a whole app starting half way would stop the page for a moment.
        settle();
        window.addEventListener("scroll", settle, { passive: true });
      },
      { rootMargin: "400px" },
    );
    approach.observe(boxRef.current);
    return () => {
      observer.disconnect();
      approach.disconnect();
      clearTimeout(resting);
      window.removeEventListener("scroll", settle);
    };
  }, []);

  const width = box && box.width < 560 ? PHONE : DESKTOP;
  const scale = box ? box.width / width : 1;
  return (
    <div
      ref={boxRef}
      dir="ltr"
      className="relative aspect-[16/10] w-full overflow-hidden rounded-tile border border-default bg-tile-quiet max-sm:aspect-[3/5]"
    >
      {box && near && (
        <iframe
          src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`}
          title="Demo panel"
          inert={!inUse}
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 origin-top-left transition-opacity duration-(--duration-slow) ${loaded ? "" : "opacity-0"}`}
          style={{ left: 0, width, height: box.height / scale, scale: String(scale) }}
        />
      )}
      {!inUse && (
        <button
          type="button"
          onClick={() => setInUse(true)}
          className="group/use absolute inset-0 grid cursor-pointer place-items-end justify-center rounded-tile pb-6 outline-none focus-visible:shadow-focus"
        >
          <span className="inline-flex h-11 items-center gap-2 rounded-full bg-inverse px-5 text-label text-on-inverse shadow-lg transition-transform duration-(--duration-base) ease-spring group-hover/use:-translate-y-1">
            <MousePointerClick aria-hidden className="size-4" />
            Use it right here
          </span>
        </button>
      )}
      {inUse && (
        <Button
          size="sm"
          className="absolute bottom-4 start-1/2 -translate-x-1/2 shadow-lg"
          onClick={() => setInUse(false)}
        >
          Back to the guide
        </Button>
      )}
    </div>
  );
}
