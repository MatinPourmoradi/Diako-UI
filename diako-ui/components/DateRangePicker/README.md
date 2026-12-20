# DateRangePicker

Presets beside a calendar for choosing a start and end date.

**When to use.** Report periods and table date filters.

**Anatomy.** `.hl-daterange` > `.hl-daterange__presets` (`.hl-menu__item`) + `.hl-calendar` with `data-in-range`, `data-range-start`, `data-range-end` days

**Variants and sizes.** Presets + one month (shown) or two months side by side on wide screens.

**States.** Range band `brand-subtle`; the two ends are `selected-bg` discs squared toward the band. Hover previews the range before the second click.

**Tokens.** DatePicker tokens + `brand-subtle`, `menu-item-hover`

**Direction (LTR / RTL).** The band's squared corners use logical radii; presets sit at inline-start.

**Accessibility.** Announce "start date" / "end date" on the ends; presets are a listbox.

**Don't.** Don't allow an end before the start: swap them.

**React API.** `DateRangePicker` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
