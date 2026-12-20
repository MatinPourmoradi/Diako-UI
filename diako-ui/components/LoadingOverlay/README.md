# LoadingOverlay

Dims a region that is refreshing and centres a Spinner over it.

**When to use.** Re-fetching a card, table or chart that already shows data (filter change, pagination).

**Anatomy.** `.hl-loading-overlay` > content (dimmed) + `.hl-loading-overlay__veil` (Spinner + optional text)

**Variants and sizes.** With or without text.

**States.** Appears only after 300ms; content stays in place at `opacity-loading`.

**Tokens.** `opacity-loading`, `brand`

**Direction (LTR / RTL).** Symmetric.

**Accessibility.** Region gets `aria-busy="true"`; focus stays where it was.

**Don't.** Not for first load (Skeleton) and not for the whole page.

**React API.** `LoadingOverlay` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
