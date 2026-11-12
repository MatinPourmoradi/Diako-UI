import { Tile, TileHead, TileLabel } from "@halo/ui";
import { Layers, Plus } from "lucide-react";

const TONES = ["default", "quiet", "ink", "brand", "accent"] as const;

export default function Tones() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-3">
      {TONES.map((tone) => (
        <Tile key={tone} tone={tone} className="min-h-36">
          <TileHead icon={<Layers />} title={tone} />
          <TileLabel>Labels and discs follow the tone.</TileLabel>
        </Tile>
      ))}
      {/* Ghost: the dashed add-tile. */}
      <Tile tone="ghost" interactive render={<button type="button" />} className="min-h-36">
        <Plus className="size-(--icon-lg) stroke-[1.5]" />
        Add widget
      </Tile>
    </div>
  );
}
