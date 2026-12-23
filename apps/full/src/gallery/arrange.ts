import { ALL_ITEMS, FAMILIES } from "./families.ts";
import { pack, type Spot } from "./pack.ts";

export const GAP = 12;
/** Height of one row, and the width a column aims for. */
const ROW = 180;
const COLUMN = 172;
/** Page pixels from one row to the next. */
export const PITCH = ROW + GAP;
export const HEADING = "sign:all";
export const signId = (family: string) => `sign:${family}`;

const FEWEST = 2;
/** The widest wall planned in CSS; a wider one is measured once the page runs. */
const MOST = 14;
export const columnsFor = (width: number) => Math.max(FEWEST, Math.round((width + GAP) / (COLUMN + GAP)));

interface Layout {
  spots: Map<string, Spot>;
  rows: number;
}

/** Every family under its sign, one below the other; a search is one block of what matches. */
export function arrange(query: string, columns: number): Layout {
  const spots = new Map<string, Spot>();
  const needles = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (needles.length > 0) {
    const found = ALL_ITEMS.filter((item) => needles.every((needle) => item.words.includes(needle)));
    return pack(
      found.map(({ slug, w, h }) => ({ id: slug, w, h })),
      columns,
      0,
    );
  }
  let rows = 0;
  for (const [index, family] of FAMILIES.entries()) {
    const block = pack(
      [
        ...(index === 0 ? [{ id: HEADING, w: 4, h: 2 }] : []),
        { id: signId(family.name), w: 3, h: 1 },
        ...family.items.map(({ slug, w, h }) => ({ id: slug, w, h })),
      ],
      columns,
    );
    for (const [id, spot] of block.spots) spots.set(id, { ...spot, y: spot.y + rows });
    rows += block.rows;
  }
  return { spots, rows };
}

/**
 * The same wall as a style sheet, one plan per number of columns. The ready-made page is laid out by it, in the
 * right place on any screen before a line of script has run; the measured boxes then land on the same pixels.
 */
export function wallPlan() {
  const plans = [];
  for (let columns = FEWEST; columns <= MOST; columns++) {
    const { spots, rows } = arrange("", columns);
    const edge = (count: number) => (count - 0.5) * (COLUMN + GAP) - GAP;
    const range = [
      ...(columns > FEWEST ? [`(width >= ${edge(columns)}px)`] : []),
      ...(columns < MOST ? [`(width < ${edge(columns + 1)}px)`] : []),
    ].join(" and ");
    const places = [...spots].map(
      ([id, { x, y, w, h }]) => `[data-spot="${id}"]{--x:${x};--y:${y};--w:${w};--h:${h}}`,
    );
    plans.push(`@container wall ${range}{.wall{--columns:${columns};--rows:${rows}}${places.join("")}}`);
  }
  return plans.join("");
}
