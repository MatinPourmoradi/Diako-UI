import { Tile, TileHead, TileLabel } from "diakokit";
import { Inbox } from "lucide-react";

export default function Align() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      <Tile className="min-h-40">
        <TileHead icon={<Inbox />} title="Start (default)" />
        <TileLabel>Content flows from the top inline-start corner.</TileLabel>
      </Tile>
      <Tile align="center" className="min-h-40">
        <Inbox className="size-(--icon-lg) stroke-[1.5]" />
        <TileLabel>No new requests</TileLabel>
      </Tile>
    </div>
  );
}
