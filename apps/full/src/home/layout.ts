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
