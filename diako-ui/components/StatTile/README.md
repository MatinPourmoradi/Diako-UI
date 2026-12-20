# StatTile

A figure in a tile, with the Diako figure signature: the unit or symbol is tinted and the number stays ink.

**When to use.** KPIs inside a BentoGrid. It replaces StatCard on bento pages.

**Anatomy.** Tile > head (icon disc + period `.hl-pill-select`), `.hl-tile__label`, `.hl-figure` (`--lg|xl`) > `.hl-figure__unit` + value (+ `.hl-figure__unit--sm` secondary unit), foot (delta Badge or Link)

**Variants and sizes.** Unit before (currency, #) or after (%, min, days) the value; sizes 28 / 40 / 56. On ink tiles the unit takes `gauge-arc`.

**States.** Value counts up once when it first enters the viewport (`duration-slower`); the delta badge pops after it. Period change cross-fades the value (`duration-fast` out, `duration-base` in).

**Tokens.** `unit-accent`, type `stat` / `display-md` / `display-lg`, `disc-bg`, `ring-border`, `delta-up-bg`, `delta-down-bg`

**Direction (LTR / RTL).** In Persian the unit follows the number as a word («دقیقه», «تومان»); digits are Persian; no tracking.

**Accessibility.** The figure is read as one phrase (`aria-label="1,395 authorized runs"`); the tint is decorative.

**Don't.** Tint only the unit, never the digits. One figure per tile.

**React API.** `StatTile`, `Figure` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
