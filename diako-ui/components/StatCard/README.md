# StatCard

One KPI: label, value and a delta badge; the hero size is the single big figure of a dashboard.

**When to use.** KPI rows at the top of a dashboard (3–4 across) and the headline number above a chart.

**Anatomy.** `.hl-stat` > `.hl-stat__label`, `.hl-stat__row` (`.hl-stat__value` + delta `.hl-badge`), `.hl-stat__meta`

**Variants and sizes.** Default (`stat`, 28px) · `.hl-stat--hero` (`display-xl`, centred, with a period caption). Place it in a Card or directly on a page; on a dashboard use StatTile.

**States.** Loading → Skeleton in place of value and badge. Delta up = `delta-up-bg` / `delta-up-text` (lime), delta down = `delta-down-bg` / `delta-down-text` (violet), neutral = default badge. Counts up on first view with `duration-slower`.

**Tokens.** type `stat` / `display-xl`, `text-secondary`, `accent` + `on-accent`, `brand` + `on-brand`, `space-2`

**Direction (LTR / RTL).** Value and badge keep DOM order (value first). Use locale digits and put the percent sign per locale (`+33%` / `٪۳۳+`); wrap raw Latin numbers in `dir="ltr"`.

**Accessibility.** The delta carries its sign in text (+ / −), never colour alone; add an `aria-label` such as "up 33 percent".

**Don't.** One hero stat per view. Don't colour the value itself.

**React API.** `StatCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
