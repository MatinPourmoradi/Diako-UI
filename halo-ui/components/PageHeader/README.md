# PageHeader

Title, one-line description and page actions, closed by a hairline.

**When to use.** First child of `.hl-shell__content` on every page.

**Anatomy.** `.hl-page-header` > `.hl-page-header__text` (`__title`, `__desc`) + `.hl-page-header__actions`

**Variants and sizes.** Default: a quiet tile. `.hl-page-header--plain` drops the tile (no ground, no radius) when Tabs or a ProfileHeader follow directly. Optional Breadcrumb above the title.

**States.** Static. Actions wrap below the title under `bp-md`.

**Tokens.** `tile-quiet-bg`, `radius-tile`, type `h1` (Persian: `fa-h1`), `body`, `text-secondary`, `space-6`, `space-8`

**Direction (LTR / RTL).** Actions sit at inline-end; title drops negative tracking and uses `fa-h1` metrics in Persian.

**Accessibility.** The title is the page's only `<h1>`.

**Don't.** At most one primary Button; the rest are secondary or ghost.

**React API.** `PageHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
