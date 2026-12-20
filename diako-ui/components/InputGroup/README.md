# InputGroup

An input joined to a fixed prefix, suffix, Select or Button.

**When to use.** URLs with a fixed domain, amounts with a currency selector, search with a submit button.

**Anatomy.** `.hl-input-group` > `.hl-addon` | `.hl-input` | `.hl-btn` in any order

**Variants and sizes.** Text addon · Select addon · trailing Button.

**States.** The input keeps its states and rises above neighbours on focus.

**Tokens.** `radius-field`, `field-border`, `bg-sunken`, `text-secondary`

**Direction (LTR / RTL).** Outer corners are logical. A URL group is wrapped in `dir="ltr"` so the domain stays first.

**Accessibility.** The addon text is part of the field's accessible description (`aria-describedby`).

**Don't.** Max three parts.

**React API.** `InputGroup` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
