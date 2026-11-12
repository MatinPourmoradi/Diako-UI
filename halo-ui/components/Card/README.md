# Card

A raised container that groups one topic: header, body, optional footer.

**When to use.** Boxed content inside pages, forms and dialogs: settings groups, record summaries, list containers. On a dashboard, use Tile in a BentoGrid instead. Inside a Tile, use the flat variant.

**Anatomy.** `.hl-card` > `.hl-card__header` (`__title`, `__desc`, actions), body, `.hl-card__footer`

**Variants and sizes.** `outline` (default: `card-bg` + `card-border`) · `.hl-card--flat` (no ground, no border, no padding: for cards nested in a Tile) · `.hl-card--sunken` · `.hl-card--elevated` (`shadow-md`) · `.hl-card--interactive` · `.hl-card--compact` (`pad-card-compact`).

**States.** Interactive: rest → hover (`shadow-card-hover`, `card-border-hover`, lifts `travel-xs`) → focus (`shadow-focus`) → pressed.

**Tokens.** `card-bg`, `card-border`, `card-border-hover`, `shadow-card`, `shadow-card-hover`, `radius-card`, `pad-card`, `pad-card-compact`, `travel-xs`, type `h4`

**Direction (LTR / RTL).** Header actions sit at inline-end; padding is symmetric.

**Accessibility.** An interactive card is one `<a>` or `<button>`; don't nest other interactive elements inside it.

**Don't.** Don't nest cards in cards. Don't combine border and shadow at rest. Never a coloured side stripe.

**React API.** `Card` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
