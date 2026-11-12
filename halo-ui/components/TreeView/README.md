# TreeView

A collapsible hierarchy of rows.

**When to use.** Folder structures, org units, nested permissions, category pickers.

**Anatomy.** `ul.hl-tree[role=tree]` > `li[aria-expanded]` > `.hl-tree__row[aria-selected]` (chevron, icon, label, `.hl-tree__meta`) + nested `ul`

**Variants and sizes.** With icons, with counts, with checkboxes for multi-select.

**States.** Row: rest, hover, selected (`bg-sunken` + 600), expanded (chevron rotates 90°), focus.

**Tokens.** `radius-item`, `bg-hover`, `bg-sunken`, `border-subtle`, `text-muted`

**Direction (LTR / RTL).** Indent guide is `border-inline-start`; the chevron mirrors, then rotates.

**Accessibility.** `role="tree"` / `treeitem` / `group`, arrow keys expand, collapse and move (Left/Right swap in RTL).

**Don't.** Don't nest deeper than four levels.

**React API.** `TreeView`, `TreeItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
