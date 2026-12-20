# Tooltip

A small ink label that names a control on hover or focus.

**When to use.** Icon-only buttons, collapsed sidebar items, truncated text, keyboard shortcuts.

**Anatomy.** `.hl-tooltip` (+ `<kbd>`), positioned by a floating library

**Variants and sizes.** Plain · with shortcut.

**States.** Opens after 400ms hover or immediately on focus; fades and shifts `travel-sm` from its side (`duration-fast`) via `data-starting-style` / `data-ending-style`. Closes on Escape.

**Tokens.** `tooltip-bg`, `tooltip-text`, `radius-tooltip`, `z-tooltip`, `travel-sm`, type `label-sm`

**Direction (LTR / RTL).** Placement uses logical sides (`start` / `end`); a collapsed sidebar's tooltips open toward inline-end.

**Accessibility.** `role="tooltip"` linked by `aria-describedby`, or the same text as `aria-label`. Never put interactive content inside.

**Don't.** No essential information only in a tooltip. No tooltips on disabled buttons without a focusable wrapper.

**React API.** `Tooltip` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
