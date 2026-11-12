import { SplitTile, Tile, TileHead, TileLabel } from "@halo/ui";
import { ArrowUpRight, Server } from "lucide-react";
import { Link } from "react-router";

export default function InteractiveAndSplit() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      {/* One link for the whole tile: it lifts on hover and settles on press. */}
      <Tile interactive render={<Link to="/components/bento-grid" />} className="min-h-40">
        <TileHead
          icon={<Server />}
          title="Servers"
          end={<ArrowUpRight className="size-(--icon-md) stroke-[1.5] rtl:-scale-x-100" />}
        />
        <TileLabel>12 online · 1 degraded</TileLabel>
      </Tile>
      <SplitTile>
        <Tile>
          <TileLabel>Today</TileLabel>
          <p className="text-h3">48 sessions</p>
        </Tile>
        <Tile tone="quiet">
          <TileLabel>Yesterday</TileLabel>
          <p className="text-h3">41 sessions</p>
        </Tile>
      </SplitTile>
    </div>
  );
}
