import { BentoGrid, BentoItem, Tile, TileLabel } from "diakokit";

const ITEMS = [
  { colSpan: 6, rowSpan: 2 },
  { colSpan: 3 },
  { colSpan: 3 },
  { colSpan: 4 },
  { colSpan: 2 },
  { colSpan: 12 },
] as const;

export default function Spans() {
  return (
    <BentoGrid className="w-full">
      {ITEMS.map((item, index) => (
        <BentoItem key={index} {...item}>
          <Tile tone={index === 0 ? "ink" : "default"}>
            <TileLabel>
              colSpan {item.colSpan}
              {"rowSpan" in item && ` · rowSpan ${item.rowSpan}`}
            </TileLabel>
          </Tile>
        </BentoItem>
      ))}
    </BentoGrid>
  );
}
