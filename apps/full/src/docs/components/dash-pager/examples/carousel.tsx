import { DashPager, IconButton, Tile, TileLabel } from "@halo/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const TIPS = [
  "Pin the reports you open every day.",
  "Press Mod + K to jump anywhere.",
  "Invite admins from Settings › Members.",
  "Export any table as CSV.",
];

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const step = (delta: number) => setIndex((current) => (current + delta + TIPS.length) % TIPS.length);
  return (
    <Tile tone="ink" className="w-full max-w-sm">
      <TileLabel>
        Tip {index + 1} of {TIPS.length}
      </TileLabel>
      <p className="min-h-12 text-body-lg">{TIPS[index]}</p>
      {/* Previous / next give keyboard users a path; the dashes jump directly. */}
      <div className="flex items-center justify-between">
        <DashPager count={TIPS.length} index={index} onIndexChange={setIndex} aria-label="Tips" />
        <div className="flex gap-1">
          <IconButton
            size="sm"
            variant="ghost"
            className="text-current"
            icon={<ChevronLeft className="rtl:-scale-x-100" />}
            aria-label="Previous tip"
            onClick={() => step(-1)}
          />
          <IconButton
            size="sm"
            variant="ghost"
            className="text-current"
            icon={<ChevronRight className="rtl:-scale-x-100" />}
            aria-label="Next tip"
            onClick={() => step(1)}
          />
        </div>
      </div>
    </Tile>
  );
}
