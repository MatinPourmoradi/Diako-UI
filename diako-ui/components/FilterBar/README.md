# FilterBar

A row of filter chips, an add-filter chip, sort and view controls above a list or table.

**When to use.** When users combine several filters. For a single search field use the Table toolbar alone.

**Anatomy.** `.hl-filterbar` > `.hl-filterbar__label`, `.hl-chip` (applied, removable), `.hl-chip--dashed` (add filter), `.hl-filterbar__spacer`, sort Select, view SegmentedControl

**Variants and sizes.** Applied filters show `Field: value` and a remove button; the dashed chip opens a menu of fields.

**States.** Chip states from Chip. "Clear all" appears once two or more filters are applied.

**Tokens.** `gap-inline`, `border-default`, `text-secondary`, `control-sm`

**Direction (LTR / RTL).** Order mirrors; remove buttons stay at inline-end of each chip.

**Accessibility.** A `role="group"` with `aria-label="Filters"`; each remove button names its filter.

**Don't.** Don't hide applied filters behind a counter.

**React API.** `FilterBar` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
