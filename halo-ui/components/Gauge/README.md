# Gauge

A half-ring that shows one value against a range, with the number underneath.

**When to use.** A single score or utilisation with a known maximum: compliance, capacity, SLA.

**Anatomy.** `.hl-gauge` > `svg` (track `path.v-track` + value `path` with `pathLength="100"`) + `.hl-gauge__value`

**Variants and sizes.** Tone follows thresholds: `chart-1` normal, `warning`, `danger`; always with a word for the state.

**States.** Value sweeps in over `duration-slower`.

**Tokens.** `progress-track`, `chart-1`, `warning`, `danger`, type `display-md`

**Direction (LTR / RTL).** The arc fills left-to-right in both directions (it reads as a dial, not as text).

**Accessibility.** `role="meter"` with `aria-valuenow/min/max` and `aria-valuetext` ("84 percent, healthy").

**Don't.** Don't use several gauges side by side to compare: use bars.

**React API.** `Gauge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
