# Sparkline

A word-sized line chart with no axes, ending in a dot at the latest value.

**When to use.** Trend at a glance inside StatCards, table cells and list rows.

**Anatomy.** `svg.hl-spark` (`--lg`) > `path.v-s1|v-spos|v-sneg|v-smuted` + end `circle`

**Variants and sizes.** 96×28 (default) · 160×40. Tone: series colour, positive, negative, muted.

**States.** Draws in once over `duration-slower` (`stroke-dashoffset`); no hover.

**Tokens.** `chart-1`, `chart-positive`, `chart-negative`, `chart-line-muted`, `border-thick`

**Direction (LTR / RTL).** Time runs left-to-right in every locale: keep the svg `dir="ltr"`.

**Accessibility.** Decorative (`aria-hidden`) when the number and delta are beside it; otherwise `role="img"` with a one-line summary.

**Don't.** No fills, gradients or axes. Never the only carrier of the value.

**React API.** `Sparkline` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
