import { Tile, TileLabel, WaveBars } from "diakokit";

const SESSIONS = [
  0.32, 0.45, 0.4, 0.62, 0.55, 0.7, 0.48, 0.36, 0.58, 0.8, 0.92, 0.74, 0.66, 0.5, 0.42, 0.6, 0.78, 0.85, 0.7,
  0.52, 0.44, 0.38,
];

export default function Activity() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      <Tile>
        <TileLabel>Sign-ins, last 22 days · peak this week</TileLabel>
        <WaveBars
          data={SESSIONS}
          highlight={{ from: 15, to: 21 }}
          formatValue={(value, index) => `Day ${index + 1}: ${Math.round(value * 400)} sign-ins`}
          aria-label="Daily sign-ins over 22 days, highest in the last week"
        />
      </Tile>
      {/* On an ink tile the bars switch to the gauge colours. */}
      <Tile tone="ink">
        <TileLabel>Requests, last 22 days</TileLabel>
        <WaveBars
          data={SESSIONS.toReversed()}
          highlight={[0, 1, 2]}
          aria-label="Daily requests over 22 days"
        />
      </Tile>
    </div>
  );
}
