# DonutChart

A ring split into up to five parts, with the total in the centre and a value legend beside it.

**When to use.** Share of a whole with few parts: by OS, by status, by plan.

**Anatomy.** `.hl-donut` > `svg` (one `circle` per part: `stroke-dasharray` on `pathLength="100"`) + `.hl-donut__center`; `.hl-viz-legend--stack` lists parts with values

**Variants and sizes.** 168px (default); thinner ring for small cards. Remainder grouped as "Other" in `chart-bar-muted`.

**States.** Hover a part or its legend row: others fade to 40%, the centre shows that part's value.

**Tokens.** `chart-1…5`, `chart-bar-muted`, type `stat`, `caption`

**Direction (LTR / RTL).** The ring always starts at 12 o'clock, clockwise; the legend mirrors and sits at inline-end.

**Accessibility.** `role="img"` with the parts read out; the legend is a real list with values, so the ring is never the only source.

**Don't.** More than five parts: use RankList. Never a pie with labels on slices.

**React API.** `DonutChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
