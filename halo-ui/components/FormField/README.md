# FormField

The label, hint and error wrapper around any form control.

**When to use.** Every labelled control in a form. Stack fields with `space-5`; group sections with an `h4` and `space-8`.

**Anatomy.** `.hl-field` > `.hl-field__label` (+ `.hl-field__req`), control, `.hl-field__hint` or `.hl-field__error`

**Variants and sizes.** Stacked (default). `.hl-field--row` puts the label in a 1fr column and the control in 2fr for settings pages.

**States.** default (hint), invalid (error replaces hint, icon + `danger-text`), disabled (label stays `text-primary`), required (asterisk in `danger-text` + `aria-required`).

**Tokens.** `field-label`, `field-hint`, `danger-text`, type `label`, `caption`, `space-1-5`

**Direction (LTR / RTL).** Label and messages align to `start`; the row layout mirrors automatically.

**Accessibility.** `<label for>` or wrapping label; hint and error ids joined in `aria-describedby`; error announced with `role="alert"`.

**Don't.** Don't show hint and error together. Don't validate on every keystroke: validate on blur, re-validate on change once invalid.

**React API.** `FormField` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
