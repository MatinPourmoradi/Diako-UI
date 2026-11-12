# Tile

The bento container: a borderless block with a 28px corner, in white, quiet, ink, violet or lime.

**When to use.** Every block inside a BentoGrid. Card remains for boxed content inside pages and dialogs; Tile is for the dashboard surface.

**Anatomy.** `.hl-tile` (`--quiet|ink|brand|accent|ghost`, `--center`, `--interactive`) > `.hl-tile__head` (`.hl-icon-disc`, `.hl-pill-select`), `.hl-tile__title`, `.hl-tile__label`, `.hl-tile__grow`, `.hl-tile__foot`; `.hl-tile--split` stacks two inner tiles that share one outer shape

**Variants and sizes.** Tones: default (`tile-bg`), quiet, ink, brand, accent, ghost (dashed add-tile). Split: two stacked sub-tiles with `radius-tile-inner` between them and `radius-tile` outside.

**States.** `--interactive`: lifts `travel-sm` on hover, settles to 0.99 on press, `shadow-focus` on focus. Static tiles never move.

**Tokens.** `tile-bg`, `tile-quiet-bg`, `tile-ink-bg`, `tile-ink-text`, `brand`, `accent`, `radius-tile`, `radius-tile-inner`, `pad-tile`, `disc-bg`

**Direction (LTR / RTL).** Head: icon disc at inline-start, control at inline-end.

**Accessibility.** An interactive tile is one `<a>` or `<button>`; coloured tiles keep 4.5:1 text (`on-brand`, `on-accent`, `tile-ink-text`).

**Don't.** Don't nest a Tile in a Tile except through `--split`. Don't add a border to make it "pop": change its tone or size.

**React API.** `Tile`, `TileHead`, `SplitTile` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
