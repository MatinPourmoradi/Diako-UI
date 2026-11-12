# OrbitGauge

A solid ink disc with a tick ring and a single arc: one percentage, shown as an object rather than a chart.

**When to use.** One headline ratio per dashboard: coverage, growth, completion. Place it in a transparent tile so the circle breaks the grid.

**Anatomy.** `.hl-orbit` (`--_v` 0–100, `--sm`) > svg (`.o-ticks`, `.o-track`, `.o-value`, all `pathLength="100"`) + `.hl-orbit__text` (`b` value + label)

**Variants and sizes.** 168px · 112px.

**States.** The arc draws from 0 on first view (`duration-slower`, `ease-expo`) while the value counts up; on data change it eases to the new length.

**Tokens.** `tile-ink-bg`, `tile-ink-text`, `gauge-arc`, `gauge-track`, `gauge`

**Direction (LTR / RTL).** Starts at 12 o'clock, clockwise, in both directions; the value uses locale digits.

**Accessibility.** `role="img"` with value and label, or `role="meter"`. The arc is 3:1 on the disc in both themes.

**Don't.** One per view. Not for comparing several values (RingStack).

**React API.** `OrbitGauge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
