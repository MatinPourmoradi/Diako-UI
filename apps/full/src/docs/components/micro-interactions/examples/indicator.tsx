import { useSharedIndicator } from "diakokit";
import { useRef, useState } from "react";

const ITEMS = ["Overview", "Activity", "Billing", "Settings"];

export default function Indicator() {
  const [active, setActive] = useState("Overview");
  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSharedIndicator(listRef, pillRef, active);
  return (
    <div ref={listRef} className="relative inline-flex gap-1 rounded-full bg-sunken p-1">
      {/* Positioned by the hook; only translate transitions. */}
      <span
        ref={pillRef}
        aria-hidden
        className="absolute rounded-full bg-surface shadow-sm transition-[translate] duration-(--duration-base) ease-standard motion-reduce:transition-none"
      />
      {ITEMS.map((item) => (
        <button
          key={item}
          type="button"
          data-indicator-key={item}
          aria-pressed={item === active}
          onClick={() => setActive(item)}
          className="relative cursor-pointer rounded-full px-4 py-1.5 text-label text-secondary outline-none aria-pressed:text-primary focus-visible:shadow-focus"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
