# WaveBars

A row of thin rounded bars centred on a midline, like a waveform, with the focus period highlighted.

**When to use.** Rhythm of activity inside a tile, where the shape matters more than exact values: daily requests, sessions, sign-ins.

**Anatomy.** `.hl-wave[data-reveal]` > `i` (`--_h` height %, `--i` index, `data-on`, `data-ink`)

**Variants and sizes.** 12–32 bars; violet highlight on default tiles, lime on ink tiles.

**States.** First view: bars grow from the midline (`scaleY`), staggered by `stagger-dense`, capped at 60. Hover changes a bar's colour to `chart-1` (no scaling) and a tooltip gives its value.

**Tokens.** `chart-1`, `chart-2`, `chart-bar-muted`, `gauge-arc`, `gauge-track`, `radius-full`

**Direction (LTR / RTL).** Always LTR (time).

**Accessibility.** `role="img"` with a summary; the related figure is text beside it.

**Don't.** Not for precise comparison (BarChart). Don't label every bar.

**React API.** `WaveBars` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
