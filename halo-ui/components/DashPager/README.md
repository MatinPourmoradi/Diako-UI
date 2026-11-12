# DashPager

Dots where the current one stretches into a dash.

**When to use.** Paging small carousels inside a tile: insights, tips, onboarding slides.

**Anatomy.** `.hl-dash-pager` > `button[aria-current]`…

**Variants and sizes.** 3–6 positions; inherits `currentColor` on ink tiles.

**States.** The dash grows by `scaleX` (0.32 → 1) with `duration-base` + `ease-expo`: no layout change.

**Tokens.** `border-strong`, `text-primary`, `radius-full`

**Direction (LTR / RTL).** Order mirrors.

**Accessibility.** Buttons labelled "Slide n"; `aria-current="true"` on the active one; the carousel also has prev/next for keyboard.

**Don't.** Decorative-only pagers must be `aria-hidden` and non-focusable.

**React API.** `DashPager` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
