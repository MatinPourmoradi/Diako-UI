# LineChart

Lines over time for up to five series, with a dashed line for the previous period.

**When to use.** Trends and comparisons over time when the hero ChartCard is too much: card-sized charts in a Grid.

**Anatomy.** `.hl-viz` > `svg` (`path.v-s1…v-s5`, `.v-smuted.v-dash`, `.v-grid`, `text`) + `.hl-viz-legend`

**Variants and sizes.** Smooth (default) or straight segments; with previous-period dashed line; with end labels instead of a legend when there is room.

**States.** Hover: vertical guide + dots on each series + tooltip listing values. Legend items toggle series (`aria-pressed`). Lines draw in over `duration-slower`.

**Tokens.** `chart-1…5`, `chart-line-muted`, `chart-grid`, `border-thick`, `text-muted`

**Direction (LTR / RTL).** Always LTR for time; legend and titles follow the page direction.

**Accessibility.** `role="img"` with a trend summary and a table alternative. The comparison line is dashed, not just lighter.

**Don't.** No area fills or gradients. Don't smooth data that has real spikes users must see.

**React API.** `LineChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
