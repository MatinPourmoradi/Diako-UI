# KanbanBoard

Columns of draggable cards for work that moves through stages.

**When to use.** Request queues, ticket boards, pipelines with 3–6 stages.

**Anatomy.** `.hl-kanban` > `.hl-kanban__col` (`.hl-kanban__head`, `.hl-kcard`…, `.hl-kanban__drop`); `.hl-kcard` > Badge, `.hl-kcard__title`, `.hl-kcard__foot`

**Variants and sizes.** Card with tag, title, meta and assignee; column with count and add button.

**States.** Card: rest, hover (`shadow-card-hover`), dragging (`shadow-popover`, 2° tilt), drop target (dashed placeholder). Columns scroll independently.

**Tokens.** `bg-sunken` (column), `card-bg`, `card-border`, `radius-card` (column), `radius-popover` (card), `shadow-card-hover`, `shadow-popover`, `border-dashed`

**Direction (LTR / RTL).** Columns flow from inline-start; the horizontal scroll starts at the start edge.

**Accessibility.** Every drag has a keyboard path (Space to lift, arrows to move, Space to drop) and a "Move to…" menu; moves are announced.

**Don't.** More than six columns needs a different view (Table with a status column).

**React API.** `KanbanBoard`, `KanbanColumn`, `KanbanCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
