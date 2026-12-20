# RingStack

Three concentric rings that compare up to three ratios at once, with a value legend.

**When to use.** Related completion rates: protected / compliant / patched; goals by team.

**Anatomy.** `.hl-ringstack` > svg (track + `.r-1|r-2|r-3` circles with `--_v`) + `.hl-ringstack__center`; `.hl-viz-legend--stack` beside it

**Variants and sizes.** 2 or 3 rings.

**States.** Rings draw outward-in with a 120ms offset each; hovering a legend row dims the other rings to 40% opacity.

**Tokens.** `chart-1`, `chart-2`, `chart-5`, `progress-track`

**Direction (LTR / RTL).** Clockwise from 12 o'clock in both directions; the legend mirrors.

**Accessibility.** `role="img"` with all three values; the legend carries the same values as text.

**Don't.** More than three series: use BarChart.

**React API.** `RingStack` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
