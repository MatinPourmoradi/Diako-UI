/** The bento plane: cells that tile edge to edge, so the world can repeat without a seam. */
const CELL = 176;
const GAP = 12;
const PITCH = CELL + GAP;

/** World pixels. */
export interface Placement {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** One arrangement of the plane. */
export interface World {
  w: number;
  h: number;
  /** Zoom of the plane, unless the screen is so large that it needs more to keep the wrap out of sight. */
  scale: number;
  /** The largest tile; the world must exceed the screen by this much. */
  tile: { w: number; h: number };
}

const DESK_ROWS = 10;
export const PHONE_ROWS = 14;
export const DESK: World = { w: 16 * PITCH, h: DESK_ROWS * PITCH, scale: 1, tile: { w: 740, h: 560 } };
/** Four columns of tiles, each two cells wide: about three quarters of a phone, so the neighbours show. */
export const PHONE: World = { w: 8 * PITCH, h: PHONE_ROWS * PITCH, scale: 0.8, tile: { w: 364, h: 560 } };
/** A phone, held either way; the same as the `phone` variant and the home rules in styles.css. */
export const PHONE_QUERY = "(width < 640px) or (height < 480px)";

/** A tile's place in each world. */
export interface Places {
  desk: Placement;
  phone: Placement;
}

/** From cells: column, row, columns wide, rows high. */
export const cells = (
  column: number,
  row: number,
  wide: number,
  high: number,
  rows = DESK_ROWS,
): Placement => ({
  x: column * PITCH,
  y: (row % rows) * PITCH,
  w: wide * PITCH - GAP,
  h: high * PITCH - GAP,
});

export const centre = ({ x, y, w, h }: Placement) => ({ x: x + w / 2, y: y + h / 2 });

/** How many worlds a tile must move to be as near as it can be to a point. */
export const worldsFrom = (place: Placement, from: { x: number; y: number }, world: World) => ({
  kx: Math.round((from.x - centre(place).x) / world.w),
  ky: Math.round((from.y - centre(place).y) / world.h),
});
