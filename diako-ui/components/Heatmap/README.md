# Heatmap

A grid of cells whose tint shows intensity across two dimensions.

**When to use.** Activity by weekday × hour, usage calendars, cohort tables.

**Anatomy.** `.hl-heat` > `.hl-heat__grid` (row label + `i.hl-heat__cell[data-l="0-5"]`…, hour labels) + `.hl-heat__scale`

**Variants and sizes.** Day × hour (shown) · calendar year (53 × 7) · matrix with values in cells.

**States.** Hover: cell gets a 2px `text-primary` outline and a tooltip with the exact value.

**Tokens.** `chart-seq-1…5`, `bg-sunken`, `text-muted`

**Direction (LTR / RTL).** Hours run left-to-right; day labels may be localised.

**Accessibility.** `role="img"` with a summary; exact values reachable in a table. Steps differ in lightness, so it survives greyscale.

**Don't.** Max six steps. Don't use two hues.

**React API.** `Heatmap` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
