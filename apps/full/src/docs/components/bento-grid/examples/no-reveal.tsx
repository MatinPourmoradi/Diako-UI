import { BentoGrid, BentoItem, Tile, TileLabel } from "diakokit";

export default function NoReveal() {
  return (
    <BentoGrid reveal={false} className="w-full">
      <BentoItem colSpan={4}>
        <Tile>
          <TileLabel>No entrance</TileLabel>
        </Tile>
      </BentoItem>
      <BentoItem colSpan={4}>
        <Tile tone="quiet">
          <TileLabel>Shown at once</TileLabel>
        </Tile>
      </BentoItem>
      <BentoItem colSpan={4}>
        <Tile tone="accent">
          <TileLabel>Good for pages you return to often</TileLabel>
        </Tile>
      </BentoItem>
    </BentoGrid>
  );
}
