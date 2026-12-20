import { MilestoneTrack, Tile, TileLabel } from "diakokit";

export default function Releases() {
  return (
    <Tile className="w-full max-w-2xl">
      <TileLabel>Release plan</TileLabel>
      <MilestoneTrack
        aria-label="Release plan"
        items={[
          { id: "alpha", label: "Alpha", date: "3 March", dateTime: "2026-03-03", position: 0.08 },
          { id: "beta", label: "Beta", date: "21 May", dateTime: "2026-05-21", position: 0.36 },
          { id: "rc", label: "RC", date: "2 Sept", dateTime: "2026-09-02", position: 0.62, state: "current" },
          { id: "ga", label: "GA", date: "1 Dec", dateTime: "2026-12-01", position: 0.9, state: "next" },
        ]}
      />
    </Tile>
  );
}
