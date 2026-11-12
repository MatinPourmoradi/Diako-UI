# Select

A pill trigger that opens a DropdownMenu of options.

**When to use.** Choosing one of 5+ options, page size, filters. Under 5 visible options prefer SegmentedControl or Radio.

**Anatomy.** `button.hl-input` > `.hl-select__value` + chevron; the list is a `.hl-menu` with `.hl-menu__item[aria-selected]`

**Variants and sizes.** Same variants and sizes as Input. Multi-select shows Chips in the trigger.

**States.** rest, hover, open (`data-popup-open` on the trigger: focus ring stays, chevron rotates 180°), highlighted option (`data-highlighted`), selected option (600 weight + check at inline-end), invalid, disabled. The list opens with the popover transition in MOTION.md.

**Tokens.** Input tokens + `menu-bg`, `menu-border`, `menu-item-hover`, `shadow-popover`, `radius-popover`, `radius-item`, `pad-menu`, `z-dropdown`

**Direction (LTR / RTL).** The chevron stays at inline-end; the menu aligns to the trigger's inline-start edge.

**Accessibility.** Base UI Select: `role="combobox"` + `listbox`, type-ahead, Escape closes and returns focus to the trigger.

**Don't.** Don't use for actions (that is a DropdownMenu). Don't hide a required choice behind a placeholder that looks like a value.

**React API.** `Select` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
