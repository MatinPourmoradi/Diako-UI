import { DotMatrix, Tile, TileLabel } from "@halo/ui";

export default function Counts() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      <Tile>
        <TileLabel>Billing cycle: day 12 of 30</TileLabel>
        <DotMatrix total={30} filled={11} current={12} aria-label="Day 12 of 30 in the billing cycle" />
      </Tile>
      {/* On an ink tile the dots switch to the gauge colours. */}
      <Tile tone="ink">
        <TileLabel>Seats used: 18 of 24</TileLabel>
        <DotMatrix total={24} filled={18} columns={8} aria-label="18 of 24 seats used" />
      </Tile>
    </div>
  );
}
