# Pagination

Page-by-page navigation for tables and lists.

**When to use.** Under a Table when results exceed one page. Pair with a page-size Select at inline-start.

**Anatomy.** `.hl-pager` > `.hl-pager__item` (`aria-current="page"`), `.hl-pager__gap`

**Variants and sizes.** Full (numbers) or compact (prev / next + "3 of 16").

**States.** rest, hover (`bg-hover`), current (ink disc), disabled (prev on first page).

**Tokens.** `control-sm`, `selected-bg`, `selected-text`, `bg-hover`, `ring-border` (prev/next rings), `radius-control`

**Direction (LTR / RTL).** Prev/next chevrons take `.hl-icon--flip`. Numerals follow the locale (Persian digits under `lang=fa`).

**Accessibility.** `<nav aria-label="Pagination">`, each item labelled ("Page 3"), `aria-current="page"`.

**Don't.** Don't show more than seven items; collapse with gaps.

**React API.** `Pagination` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
