import type { RefObject } from "react";

/** The actor's cursor, parked in the corner of its tile until the actor moves it. */
export function GhostCursor({ ref }: { ref: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={ref}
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
  );
}
