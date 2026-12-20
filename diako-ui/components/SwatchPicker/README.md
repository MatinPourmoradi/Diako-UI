# SwatchPicker

A row of colour discs for choosing one colour.

**When to use.** Label and category colours, chart series colour, theme accent in panel settings.

**Anatomy.** `.hl-swatches` > `label.hl-swatch` (`--_c` = a colour token) > native radio + check

**Variants and sizes.** Any set of colour tokens; `.hl-swatch--light` switches the check to dark on light colours.

**States.** rest, hover, selected (check + double ring in `text-primary`), focus.

**Tokens.** `chart-1…5`, `brand`, `accent`, `text-primary`, `bg-surface`, `radius-full`

**Direction (LTR / RTL).** Order mirrors.

**Accessibility.** A radio group; every swatch has a colour name as its label.

**Don't.** Never offer colours outside the token set.

**React API.** `SwatchPicker` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
