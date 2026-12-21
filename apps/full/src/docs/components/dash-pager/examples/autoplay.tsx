import { DashPager, Tile, TileLabel } from "diakokit";
import { useEffect, useState } from "react";

const SLIDES = ["Revenue is up 12% this week.", "3 requests wait for you.", "Backups ran at 02:00."];
const INTERVAL_MS = 3000;

export default function Autoplay() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <Tile
      tone="quiet"
      className="w-full max-w-sm"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <TileLabel>{paused ? "Paused" : "Playing"}</TileLabel>
      <p className="min-h-12 text-body-lg">{SLIDES[index]}</p>
      <DashPager count={SLIDES.length} index={index} onIndexChange={setIndex} aria-label="Highlights" />
    </Tile>
  );
}
