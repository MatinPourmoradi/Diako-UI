# PricingCard

A plan card: name, price, feature list and one action; the featured plan inverts to ink with a lime action.

**When to use.** Billing and upgrade pages, 2–4 plans in a Grid.

**Anatomy.** `.hl-plan` (`--featured`) > `.hl-plan__name` (+ Badge), `.hl-plan__price` (+ `<small>` period), `.hl-plan__list`, Button

**Variants and sizes.** Default · featured (one per set).

**States.** Current plan: Button becomes disabled "Current plan". Billing period switch is a SegmentedControl above the set.

**Tokens.** `card-bg`, `card-border`, `bg-inverse`, `text-inverse`, `accent`, `on-accent`, `radius-overlay`, `pad-card`, type `display-md`

**Direction (LTR / RTL).** Prices use locale digits and currency placement; no tracking on Persian prices.

**Accessibility.** The plan name is a heading; the price is read with its period.

**Don't.** Only one featured plan. Don't hide the price behind a toggle default.

**React API.** `PricingCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
