# Breadcrumb

The path from the panel root to the current page.

**When to use.** Pages three or more levels deep, above the PageHeader title or in the Topbar.

**Anatomy.** `ol.hl-crumbs` > `li` > `a` / `[aria-current="page"]`, separated by a small chevron icon

**Variants and sizes.** Collapse the middle to an ellipsis menu beyond four levels.

**States.** Link rest (`text-secondary`), hover (underline, `text-primary`), current (`text-primary`, 500).

**Tokens.** `text-muted`, `text-secondary`, `text-primary`, type `body-sm`, `space-2`

**Direction (LTR / RTL).** Separator chevrons take `.hl-icon--flip` so they point along the reading direction.

**Accessibility.** `<nav aria-label="Breadcrumb">`, `aria-current="page"` on the last item.

**Don't.** Don't make the current page a link.

**React API.** `Breadcrumb` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
