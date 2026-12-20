# Grid

The 12-column page grid that lays out cards and sections with one gutter token.

**When to use.** Arranging dashboard widgets. KPI rows are 4 × span 3; a chart beside a list is 8 + 4.

**Anatomy.** `.hl-grid` > `.hl-col-3|4|6|8|9|12`; `.hl-grid--auto` for equal cards that wrap

**Variants and sizes.** Fixed spans or auto-fill (min 240px).

**States.** Below `bp-md` every column spans 12.

**Tokens.** `gap-grid`, `bp-md`

**Direction (LTR / RTL).** Columns flow from inline-start; nothing to mirror by hand.

**Accessibility.** Keep DOM order equal to reading order.

**Don't.** Don't nest grids more than one level. Don't hard-code pixel widths on columns.

**React API.** `Grid`, `GridItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
