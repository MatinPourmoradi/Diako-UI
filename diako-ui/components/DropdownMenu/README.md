# DropdownMenu

A floating list of actions opened from a button.

**When to use.** Row actions, the user menu, "more" overflow, export options.

**Anatomy.** `.hl-menu` > `.hl-menu__label`, `.hl-menu__item` (icon, text, `.hl-menu__end` shortcut/chevron), `.hl-menu__sep`; `.hl-menu__item--danger`

**Variants and sizes.** With icons, with shortcuts, with checkable items (`aria-checked`), with a destructive item last after a separator.

**States.** Item: rest, highlighted by pointer or keyboard (`data-highlighted`, `menu-item-hover`), checked (600), disabled (`text-disabled`), danger highlighted (`danger-subtle`). The menu scales from 0.96 and fades from `--transform-origin` (`duration-base`, `ease-enter`) via `data-starting-style`.

**Tokens.** `menu-bg`, `menu-border`, `menu-item-hover`, `shadow-popover`, `radius-popover` (menu), `radius-item` (item), `pad-menu`, `menu-item-height`, `z-dropdown`

**Direction (LTR / RTL).** Aligns to the trigger's inline-end by default for row actions; submenu chevrons flip and submenus open toward inline-end.

**Accessibility.** Base UI Menu: `role="menu"` / `menuitem`, arrow keys, type-ahead, Escape closes and returns focus.

**Don't.** Not for choosing a form value (Select). Max ~9 items; group with labels.

**React API.** `DropdownMenu` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
