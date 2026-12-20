# SlideToggle

A segmented control whose ink thumb slides between options instead of jumping.

**When to use.** Switching a period or mode where the change should feel physical: Day / Week / Month, Monthly / Yearly, List / Board.

**Anatomy.** `.hl-slide` (`--_n` = option count) > `button[aria-pressed]`…; the thumb is `::before`, moved by `--_i` (set from `:has()` in CSS or from React)

**Variants and sizes.** 2–5 equal-width options.

**States.** Thumb travels with `duration-slow` + `ease-expo`; labels cross-fade colour over `duration-base`. Press: no scale (the thumb is the feedback).

**Tokens.** `selected-bg`, `selected-text`, `bg-sunken`, `radius-control`, `control-sm`

**Direction (LTR / RTL).** The thumb's translate is multiplied by `--hl-dir`, so option 1 is at inline-start in both directions.

**Accessibility.** `role="radiogroup"` + `radio`; arrow keys follow direction; the thumb is decorative.

**Don't.** Options must be short and of similar length. More than five: Select.

**React API.** `SlideToggle` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
