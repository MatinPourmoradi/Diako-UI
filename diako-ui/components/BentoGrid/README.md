# BentoGrid

The signature page layout: soft, borderless tiles of different sizes packed on `page-bg` with the tight `gap-bento` between them, so the dashboard reads as one sculpted surface.

**When to use.** The default layout of every dashboard and overview page. Use it instead of a uniform card grid: let the most important number take a tall or wide tile, and give small facts small tiles.

**Anatomy.** `.hl-bento` (12 columns, `grid-auto-flow: dense`, rows of `tile-row`) > `.hl-tile.hl-b-{2|3|4|5|6|7|8|9|12}` (+ `.hl-b-r2|r3` for row span). Add `data-reveal` and a `--i` index per tile for the staggered entrance.

**Variants and sizes.** Composition rules: one ink tile and at most one colour tile (brand or accent) per view; mix at least three tile sizes; a round element (OrbitGauge, RingButton) may sit in a transparent tile to break the grid.

**States.** Entrance: tiles rise `travel-lg` and fade, staggered by `stagger-step` (max 12). Below `bp-lg` every tile spans 6, below `bp-sm` 12.

**Tokens.** `gap-bento`, `radius-tile`, `tile-row`, `bg-canvas`, `tile-bg`, `stagger-step`, `ease-expo`

**Direction (LTR / RTL).** Tiles flow from inline-start; `dense` packing keeps DOM order as reading order on small screens.

**Accessibility.** DOM order is the reading order; every tile with a purpose has a heading or `aria-label`; decorative tiles are `aria-hidden`.

**Don't.** No borders or shadows on tiles. Never more than 12 tiles above the fold. Don't make every tile the same size: that is a card grid, not a bento.

**React API.** `BentoGrid`, `BentoItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
