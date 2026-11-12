# Tabs

Switches between sibling views. Underline tabs for in-page sections, pill tabs for top-level navigation.

**When to use.** Underline: sections of one page (Run as admin · Admin sessions · Servers). Pill: a horizontal main nav when a panel has no sidebar.

**Anatomy.** `.hl-tabs` > `.hl-tab[aria-selected]`

**Variants and sizes.** `.hl-tabs--pill` for the ink-pill navigation. A tab may carry a count Badge.

**States.** rest (`tab-text`), hover (`tab-text-active`), selected (`tab-indicator` underline 2px / `selected-bg` pill), focus, disabled (`text-disabled`).

**Tokens.** `tab-text`, `tab-text-active`, `tab-indicator`, `border-subtle`, `border-thick`, `selected-bg`, `selected-text`, `radius-control`, `tab-height`, `space-5`

**Direction (LTR / RTL).** Tab order and the indicator follow direction automatically. The indicator glides between tabs with `duration-slow` + `ease-expo` (Base UI `Tabs.Indicator` exposes the active tab's position as CSS variables; transition its `transform`, not its `left`/`width`).

**Accessibility.** Base UI Tabs: `role="tablist"` / `tab` / `tabpanel`, roving tabindex, arrow keys respect direction (ArrowRight = previous in RTL) through Base UI's DirectionProvider.

**Don't.** Don't mix both variants in one bar. Don't wrap to two lines: scroll horizontally.

**React API.** `Tabs`, `Tab` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
