/** The bento plane: 16 × 10 cells that tile edge to edge, so the world can repeat without a seam. */
const CELL = 176;
const GAP = 12;
const PITCH = CELL + GAP;
const COLUMNS = 16;
const ROWS = 10;

export const WORLD_W = COLUMNS * PITCH;
export const WORLD_H = ROWS * PITCH;

/** World pixels. */
export interface Placement {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** From cells: column, row, columns wide, rows high. */
export const cells = (column: number, row: number, wide: number, high: number): Placement => ({
  x: column * PITCH,
  y: (row % ROWS) * PITCH,
  w: wide * PITCH - GAP,
  h: high * PITCH - GAP,
});

/** How many worlds a tile must move to be as near as it can be to a point. */
export const worldsFrom = ({ x, y, w, h }: Placement, from: { x: number; y: number }) => ({
  kx: Math.round((from.x - x - w / 2) / WORLD_W),
  ky: Math.round((from.y - y - h / 2) / WORLD_H),
});
