# List

Rows of leading visual, title, description and trailing meta or action.

**When to use.** Short collections where a Table is too heavy: recent items, members, devices, settings links.

**Anatomy.** `ul.hl-list` > `.hl-list__item` > leading (Avatar, icon, Checkbox), `.hl-list__body` (`__title`, `__desc`), `.hl-list__end`

**Variants and sizes.** Plain (hairline rows) · `.hl-list--card` (boxed) · `.hl-list--interactive` (hover rows) · link rows end with a chevron.

**States.** Row: rest, hover (`table-row-hover`), focus, selected. Loading = Skeleton rows; empty = EmptyState.

**Tokens.** `row-height`, `table-border`, `table-row-hover`, `card-bg`, `card-border`, `radius-card` (card list), `radius-item` (row band)

**Direction (LTR / RTL).** Leading at inline-start, trailing at inline-end; trailing chevrons take `.hl-icon--flip`.

**Accessibility.** `<ul>`/`<li>`; a whole-row link is one `<a>`; don't nest a second link inside it.

**Don't.** More than three columns of data per row means it is a Table.

**React API.** `List`, `ListItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
