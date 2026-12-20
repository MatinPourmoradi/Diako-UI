# RankList

A ranked list where each row's tinted bar shows its share.

**When to use.** Top-N breakdowns beside a chart: top applications, pages, countries, users.

**Anatomy.** `ol.hl-rank` (`--neutral`) > `.hl-rank__item` (`--_v` share 0–100, unitless) > label + value

**Variants and sizes.** Violet tint (default) or neutral; 5–8 rows with "View all".

**States.** Row hover lifts the tint to `bg-hover`. On first view the share bars grow from inline-start with `scaleX` (`duration-slow`), staggered by `stagger-step`.

**Tokens.** `brand-subtle`, `bg-sunken`, `radius-item`, `menu-item-height`

**Direction (LTR / RTL).** Bars are scaled from `transform-origin: left` in LTR and `right` in RTL; values sit at inline-end.

**Accessibility.** An ordered list; the value is text, the bar is decorative.

**Don't.** Sort descending; don't mix units.

**React API.** `RankList` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
