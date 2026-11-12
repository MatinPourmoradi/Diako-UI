# Badge

A small pill for status, counts and deltas.

**When to use.** Row status, nav counts, KPI deltas, tags on buttons ("CSV").

**Anatomy.** `.hl-badge` (+ optional `.hl-badge__dot` or small icon)

**Variants and sizes.** tone: neutral (default) · `brand` · `accent`/`success` · `warning` · `danger` · `info` · `inverse`. style: solid (default) · `.hl-badge--soft` (tint ground + `*-text`). size: md 22 · `sm` 18. `.hl-badge--count` centres a number.

**States.** Static. A count badge pops in with `ease-spring`.

**Tokens.** `badge-neutral-bg`, `badge-neutral-text`, `brand`/`on-brand`, `accent`/`on-accent`, `delta-up-*`, `delta-down-*`, `*-subtle`/`*-text`, `badge-height`, `radius-badge`, `scale-pop`, type `label-sm`

**Direction (LTR / RTL).** Dot or icon is at inline-start. Keep signs and digits in the locale.

**Accessibility.** Status never by colour alone: always a word, sign or icon. Decorative counts get `aria-label` ("12 pending requests").

**Don't.** Don't use solid lime or violet badges as buttons. No more than two badges side by side.

**React API.** `Badge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
