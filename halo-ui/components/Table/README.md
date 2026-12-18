# Table

A borderless data table: muted sortable headers, hairline row dividers, and a toolbar with count, search, filters and export.

**When to use.** Any list of records. Combine `.hl-toolbar` above and Pagination below.

**Anatomy.** `.hl-toolbar` (`__count`, search Input, `__spacer`, Buttons) + `.hl-table-wrap` > `table.hl-table` (`th` > `.hl-table__sort`, `td`, `.hl-table__cell`, `.hl-status`)

**Variants and sizes.** density: `.hl-table--compact` 44 · default 56 · `.hl-table--relaxed` 64. `.hl-table--sticky` pins the header. Cell helpers: `.is-num` (end-aligned), `.is-muted`.

**States.** Row: rest → hover (`table-row-hover`, drawn as a rounded band with `radius-item`) → selected `aria-selected` (`table-row-selected`). Header: unsorted / ascending / descending via `aria-sort`. Table: loading (Skeleton rows), empty (EmptyState in one full-width cell), error (Alert above). Rows never animate.

**Tokens.** `tile-bg` + `radius-tile` (the `.hl-table-card`), `row-height`, `table-border`, `table-header-text`, `table-row-hover`, `table-row-selected`, `radius-item`, `pad-cell-x`, type `body` / `table-header`

**Direction (LTR / RTL).** Columns mirror with direction (`text-align: start`); numbers are end-aligned. Machine names, IDs and codes stay `dir="ltr"` in mono. Dates use the locale calendar (Jalali for `fa`).

**Accessibility.** Real `<table>` with `<th scope="col">`, `aria-sort` on sorted headers, sort toggles are buttons, row checkboxes labelled per row. Wrap in a focusable scroll container when it overflows.

**Don't.** No zebra stripes, no vertical rules, no outer border. Don't truncate the identifying column.

**React API.** `DataTable`, `Table`, `TableRow`, `TableHeaderCell`, `TableCell`, `TableToolbar` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
