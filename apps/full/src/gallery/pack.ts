/** Size of a tile in cells. */
export interface Block {
  id: string;
  w: number;
  h: number;
}
export interface Spot {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Packs blocks into `columns`, each in the first place it fits, then lets neighbours grow by up to
 * `stretch` cells over what is left empty, so a family ends in a straight edge. Returns the spots and the number of rows.
 */
export function pack(
  blocks: Block[],
  columns: number,
  stretch = 2,
): { spots: Map<string, Spot>; rows: number } {
  const taken: boolean[][] = [];
  const free = (x: number, y: number, w: number, h: number) => {
    if (x < 0 || x + w > columns) return false;
    for (let row = y; row < y + h; row++)
      for (let column = x; column < x + w; column++) if (taken[row]?.[column]) return false;
    return true;
  };
  const take = ({ x, y, w, h }: Spot) => {
    for (let row = y; row < y + h; row++) {
      const line = (taken[row] ??= []);
      for (let column = x; column < x + w; column++) line[column] = true;
    }
  };

  const spots = new Map<string, Spot>();
  for (const { id, w: wanted, h } of blocks) {
    const w = Math.min(wanted, columns);
    for (let place = 0; ; place++) {
      const x = place % columns;
      const y = Math.floor(place / columns);
      if (!free(x, y, w, h)) continue;
      const spot = { x, y, w, h };
      take(spot);
      spots.set(id, spot);
      break;
    }
  }

  const rows = taken.length;
  for (let round = 0; round < stretch; round++) {
    for (const spot of spots.values()) {
      if (free(spot.x + spot.w, spot.y, 1, spot.h)) spot.w++;
      else if (free(spot.x - 1, spot.y, 1, spot.h)) {
        spot.x--;
        spot.w++;
      }
      if (spot.y + spot.h < rows && free(spot.x, spot.y + spot.h, spot.w, 1)) spot.h++;
      take(spot);
    }
  }
  return { spots, rows };
}

/** Style of a box placed in pixels; `translate`, so moving it is cheap. */
export const boxStyle = ({ x, y, w, h }: Spot) => ({ translate: `${x}px ${y}px`, width: w, height: h });
