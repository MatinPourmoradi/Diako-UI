# ChartCard

The hero time-series block: KPI row, headline value, a focused violet line over muted bars, markers, tooltip, range scrubber and period switch.

**When to use.** The main trend of a dashboard page. Any chart library can draw the plot (Recharts, visx, ECharts) as long as it reads the chart tokens.

**Anatomy.** `.hl-chart` > header (StatCards, hero stat, `.hl-legend`), `.hl-chart__plot` (svg: `.c-bar`, `.c-bar--on`, `.c-line`, `.c-line--muted`, `.c-dot`; overlays: `.hl-chart__marker`, `.hl-chart__tip`), `.hl-scrubber`, `.hl-chart__axis`, SegmentedControl

**Variants and sizes.** Line over bars (default) · line only · bars only. Up to five series: `chart-1` … `chart-5`; everything out of focus drops to `chart-bar-muted` / `chart-line-muted`.

**States.** Loading (Skeleton block), empty (EmptyState inside the plot), hover (tooltip + focus dot follow the pointer), range selected (bars in range take `chart-1` at `opacity-chart-range`), legend item pressed = that series in focus. First view: the line draws with `stroke-dashoffset` over `duration-slower` + `ease-standard`; all bars grow together from the baseline (`scaleY`) in the same `duration-slower`, no stagger.

**Tokens.** `chart-1…5`, `chart-bar-muted`, `chart-line-muted`, `chart-grid`, `opacity-chart-range`, `menu-bg` + `shadow-popover` + `radius-popover` (tooltip), `shadow-brand`, type `display-xl`, `caption`

**Direction (LTR / RTL).** Time runs left-to-right in both directions: wrap the plot, axis and scrubber in `dir="ltr"`, but let the header (stats, legend) and tooltip text follow the page direction. Axis labels use the locale calendar and digits.

**Accessibility.** `role="img"` + `aria-label` summarising the trend; offer the same data as a Table. Series differ by more than colour: focus line is 2px, comparison lines 1px, markers carry icons.

**Don't.** Never more than one focused series. No gradients under lines, no 3D, no legends inside the plot.

**React API.** `ChartCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
