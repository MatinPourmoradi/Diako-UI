# Progress

A rounded bar (`progress-height`) showing completion or share of a total.

**When to use.** Upload and task progress, quota usage, proportion bars in lists.

**Anatomy.** `.hl-progress` with `style="--_v: 64"` (0–100, unitless); optional `.hl-progress-row` (`__top` label + value)

**Variants and sizes.** tone: brand (default) · `ink` · `success` · `danger`. `.hl-progress--lg` = 10px.

**States.** Determinate: the value bar is full width and scaled with `scaleX(value / 100)` from the inline-start edge, transitioning `transform` over `duration-slow` (never `inline-size`). Indeterminate: Skeleton shimmer over the track (an allowed loop, only while loading).

**Tokens.** `progress-track`, `progress-fill`, `bg-inverse`, `chart-positive`, `danger`, `progress-height`, `radius-full`

**Direction (LTR / RTL).** `transform-origin` is `left` in LTR and `right` in RTL, so the bar grows from inline-start in both.

**Accessibility.** `role="progressbar"` + `aria-valuenow/min/max` and a visible or `aria-label` name.

**Don't.** Don't use it for values that can exceed 100%.

**React API.** `Progress` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
