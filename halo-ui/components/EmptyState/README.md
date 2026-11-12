# EmptyState

A centred message for a view with nothing to show, with a next step.

**When to use.** Empty tables and lists, zero search results, first-run pages, permission walls.

**Anatomy.** `.hl-empty` > `.hl-empty__icon`, `.hl-empty__title`, `.hl-empty__text`, `.hl-empty__actions`

**Variants and sizes.** First-use (primary action) · no-results (clear-filters action) · error (retry).

**States.** Static. Rises `travel-md` and fades in on first view (`duration-base`). The icon sits in a double ring (`ring-border` around a `disc-bg` disc).

**Tokens.** `ring-border`, `disc-bg`, `text-secondary`, type `h3`, `body`, `space-16`, `travel-md`

**Direction (LTR / RTL).** Centred, so direction only affects text shaping.

**Accessibility.** The title is a heading in document order; the icon is decorative (`aria-hidden`).

**Don't.** Don't blame the user ("You have no…"). Say what will appear here and how to add it.

**React API.** `EmptyState` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
