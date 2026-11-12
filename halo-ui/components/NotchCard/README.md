# NotchCard

A tile whose bottom inline-end corner is bitten out by a round button, so the action looks carved into the tile.

**When to use.** Tiles that open a detail page: the notch is the affordance.

**Anatomy.** `.hl-notch` (`--_ground` = the colour behind it) > `.hl-tile` + `.hl-ring-btn.hl-notch__btn`

**Variants and sizes.** Any tile tone; the button is solid or ink.

**States.** Hover on the card: the button's arrow tilts; press: button scales. The whole card is the link.

**Tokens.** `radius-tile`, `disc-lg`, `bg-canvas` (halo), `tile-bg`

**Direction (LTR / RTL).** The notch is at the bottom inline-end corner in both directions; its arrow leans with `--hl-dir`.

**Accessibility.** One link wraps the card; the button is `aria-hidden` and not separately focusable.

**Don't.** One notch per tile. Don't put other controls near the notched corner.

**React API.** `NotchCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
