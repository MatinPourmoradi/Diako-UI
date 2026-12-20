# Radio

A 20px disc for choosing exactly one option from a short list.

**When to use.** 2–5 mutually exclusive options that should all be visible.

**Anatomy.** `label.hl-check.hl-check--radio` > native `input[type=radio]` + `.hl-check__box` + `.hl-check__text`

**Variants and sizes.** Stacked (default) or inline; with description.

**States.** unselected, hover, selected (`selected-bg` disc; the inner dot scales in with `ease-spring`), focus, disabled.

**Tokens.** `field-bg`, `field-border`, `selected-bg`, `selected-text`, `radius-full`, `check-size`

**Direction (LTR / RTL).** Same as Checkbox.

**Accessibility.** Group in `<fieldset>` with a `<legend>`; arrow keys move within the group.

**Don't.** Don't use for more than five options (Select).

**React API.** `RadioGroup`, `Radio` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
