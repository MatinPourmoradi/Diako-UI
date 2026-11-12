# BarChart

Vertical bars for comparing categories or periods; the focused bar is violet, the rest are muted.

**When to use.** Counts per month, per team, per status. For share of a whole use DonutChart; for rank use RankList.

**Anatomy.** `.hl-viz` > `svg` (`rect.v-1…v-5|v-muted`, `path.v-grid`, `text`) + `.hl-viz-legend`; wrap in a Card with a SectionHeader

**Variants and sizes.** Single series · grouped (two series, shown) · stacked · horizontal for long labels.

**States.** Hover: that group gets the series colour, others `chart-bar-muted`, a tooltip follows. Loading: Skeleton block. First view: all bars grow together from the baseline (`scaleY`, `duration-slower`, no stagger).

**Tokens.** `chart-1…5`, `chart-bar-muted`, `chart-grid`, `text-muted`, tooltip = `menu-bg` + `shadow-popover` + `radius-popover`, type `caption`

**Direction (LTR / RTL).** Time-based bar charts stay LTR. Categorical ones may mirror (first category at inline-start) with the value axis on the start side.

**Accessibility.** `role="img"` + summary label, plus the same data as a Table ("View as table"). Series differ in lightness as well as hue.

**Don't.** Bars start at zero. Max five series. No 3D, no gradients.

**React API.** `BarChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
