# SectionHeader

The title row of a page section or card group: heading, one-line description, actions.

**When to use.** Above every section under the PageHeader.

**Anatomy.** `.hl-section-header` > text (`__title`, `__desc`) + `.hl-section-header__actions`

**Variants and sizes.** With description, with actions, with a count Badge beside the title.

**States.** Static; actions wrap under the title on narrow widths.

**Tokens.** type `h3` (Persian `fa-h3`), `body-sm`, `text-muted`, `gap-inline`

**Direction (LTR / RTL).** Actions at inline-end.

**Accessibility.** The title is an `<h2>` in document order.

**Don't.** No more than two actions; overflow goes into a DropdownMenu.

**React API.** `SectionHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
