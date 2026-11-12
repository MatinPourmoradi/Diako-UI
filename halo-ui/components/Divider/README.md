# Divider

A hairline that separates content, optionally carrying a short label.

**When to use.** Between groups inside a card or form, around an "or" in auth, and vertically between toolbar groups.

**Anatomy.** `hr.hl-divider` (empty) · `div.hl-divider` with text · `.hl-divider--vertical`

**Variants and sizes.** Plain, labelled, vertical.

**States.** Static.

**Tokens.** `border-subtle`, `border-default`, `text-muted`, `border-hairline`

**Direction (LTR / RTL).** Symmetric.

**Accessibility.** `<hr>` when it separates content; `role="presentation"` for the labelled and vertical forms.

**Don't.** Don't stack dividers with card borders. Prefer whitespace first.

**React API.** `Divider` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
