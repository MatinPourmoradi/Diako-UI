# PromoTile

A violet or ink tile carrying one message and a CtaButton, textured with the Diako pill pattern.

**When to use.** One contextual prompt in a bento: enable a feature, finish setup, upgrade.

**Anatomy.** `.hl-tile.hl-tile--brand.hl-promo` > `svg.hl-promo__pattern` (pill rects in `currentColor`) + title, text, CtaButton

**Variants and sizes.** Brand or ink; dismissible with a small RingButton.

**States.** Static: the pill pattern does not move. Dismiss scales the tile to 0.96 and fades (`duration-base`), then it is removed.

**Tokens.** `brand`, `on-brand`, `tile-ink-bg`, `accent`, `radius-tile`

**Direction (LTR / RTL).** The pattern sits at inline-end and mirrors.

**Accessibility.** A heading, a sentence and one button; the pattern is `aria-hidden`.

**Don't.** One per page. Not for errors or system state (Banner, Alert).

**React API.** `PromoTile` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
