# SegmentedControl

A compact set of mutually exclusive options; the selected one is an ink pill.

**When to use.** Switching a view's range or mode in place: chart period (1D · 1W · 1M · 1Y), list / grid, density.

**Anatomy.** `.hl-seg` > `.hl-seg__item[aria-pressed]`

**Variants and sizes.** Default sits in a `bg-sunken` track. `.hl-seg--plain` drops the track (as under a chart).

**States.** rest, hover (text darkens), selected (`selected-bg`, jumps: use SlideToggle when the change should glide), pressed (`scale-press`), focus, disabled.

**Tokens.** `bg-sunken`, `selected-bg`, `selected-text`, `control-sm`, `radius-control`, type `label-sm`

**Direction (LTR / RTL).** Order mirrors with direction; time ranges keep ascending order from inline-start.

**Accessibility.** `role="radiogroup"` with `role="radio"` + `aria-checked`, arrow keys move selection.

**Don't.** Not for navigation between pages (use Tabs). Max 5 options.

**React API.** `SegmentedControl` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
