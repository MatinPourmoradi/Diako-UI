# NumberInput

A numeric field with decrement and increment buttons.

**When to use.** Quantities, limits, durations with a sensible step. Free-form numbers (prices, IDs) use Input.

**Anatomy.** `.hl-input.hl-number` > `input[inputmode=numeric]`, optional `.hl-input__affix`, `.hl-number__btns` (two small IconButtons)

**Variants and sizes.** With unit affix; sizes from Input.

**States.** Input states, plus min/max reached (that button disabled). Hold to repeat.

**Tokens.** Input tokens, `control-sm` buttons, `tabular-nums`

**Direction (LTR / RTL).** Minus then plus in DOM order, so plus is nearest the inline-end edge in both directions.

**Accessibility.** Base UI NumberField: spinbutton semantics, buttons labelled "Decrease"/"Increase", ArrowUp/Down step, hold to repeat.

**Don't.** Don't use steppers for values users will type (phone, year).

**React API.** `NumberInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
