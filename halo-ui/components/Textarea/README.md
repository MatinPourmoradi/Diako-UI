# Textarea

Multi-line text field with an optional character counter.

**When to use.** Notes, reasons, descriptions: anything longer than one line.

**Anatomy.** `.hl-input.hl-input--area` > `textarea`; under it `.hl-field__foot` (`.hl-field__hint` + `.hl-field__count`)

**Variants and sizes.** Fixed rows, auto-grow, with counter.

**States.** Same as Input. The counter turns `danger-text` past the limit and the field becomes invalid.

**Tokens.** `radius-field-area`, `field-bg`, `field-border`, `field-hint`, type `body`

**Direction (LTR / RTL).** Text aligns to start; the counter sits at inline-end and uses locale digits.

**Accessibility.** Counter is linked with `aria-describedby` and announced politely near the limit.

**Don't.** Don't use for single-line values. Don't disable resize without auto-grow.

**React API.** `Textarea` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
