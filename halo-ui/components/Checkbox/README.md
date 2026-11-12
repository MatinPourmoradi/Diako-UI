# Checkbox

A 20px box for independent on/off choices; checked is an ink fill.

**When to use.** Multi-select lists, table row selection, consent. For an instant setting use Switch.

**Anatomy.** `label.hl-check` > native `input[type=checkbox]` + `.hl-check__box` (check svg) + `.hl-check__text` (optional `<small>` description)

**Variants and sizes.** With description; indeterminate (dash) for a parent of mixed children.

**States.** unchecked, hover (border `field-border-hover`), checked (`selected-bg`; the box pops and the tick draws itself), indeterminate (dash), focus (`shadow-focus`), invalid (`field-border-invalid`), disabled.

**Tokens.** `field-bg`, `field-border`, `selected-bg`, `selected-text`, `radius-check`, `check-size`, `scale-pop`, `space-3`

**Direction (LTR / RTL).** The box is always at inline-start of the label.

**Accessibility.** The native input stays in the DOM (visually hidden), so Space toggles and forms submit. Group with `<fieldset><legend>`.

**Don't.** Don't use brand violet for the checked state.

**React API.** `Checkbox` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
