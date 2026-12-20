# ProgressRing

Circular progress with the value in the centre.

**When to use.** Compact completion in cards and table cells: quota, coverage, score.

**Anatomy.** `.hl-ring` (`--_v` 0–100; `--sm|lg`; `--ink|success|danger`) > svg (track + value circle, `pathLength="100"`) + label

**Variants and sizes.** Sizes 40 / 64 / 96; tones.

**States.** Value eases to its new length over `duration-slower` (`stroke-dashoffset`). Indeterminate rotates while loading (an allowed loop).

**Tokens.** `progress-track`, `progress-fill`, `bg-inverse`, `chart-positive`, `danger`

**Direction (LTR / RTL).** Fills clockwise from 12 o'clock in both directions; the label uses locale digits.

**Accessibility.** `role="progressbar"` with value attributes, or `role="img"` with the value as label when static.

**Don't.** Don't use below 40px with a label.

**React API.** `ProgressRing` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
