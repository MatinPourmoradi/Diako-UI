# DotMatrix

A count shown as a field of dots: filled, current and remaining.

**When to use.** Small whole numbers people can feel: days left in a cycle, seats used, steps done, licences.

**Anatomy.** `.hl-dots-grid` (`--_cols`, `--ink`, `data-reveal`) > `i` (`data-on`, `data-now`, `--i`)

**Variants and sizes.** Any column count; violet (default) or ink fill; the current unit is lime with an ink ring.

**States.** First view: dots scale in one after another, staggered by `stagger-dense`, capped at 60 dots.

**Tokens.** `chart-1`, `chart-2`, `chart-bar-muted`, `accent`, `gauge-arc`, `gauge-track`

**Direction (LTR / RTL).** Fills from inline-start, row by row.

**Accessibility.** `role="img"` with "12 of 30"; always paired with the number as text.

**Don't.** Above ~100 units use Progress. Never the only place the number appears.

**React API.** `DotMatrix` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
