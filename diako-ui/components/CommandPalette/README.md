# CommandPalette

A keyboard-first search dialog (⌘K) over pages, records and actions.

**When to use.** Global quick navigation in any panel with more than ~10 destinations.

**Anatomy.** `.hl-palette` > `.hl-palette__search` (icon, input, `.hl-kbd`), `.hl-palette__list` (`.hl-menu__label`, `.hl-menu__item`), `.hl-palette__foot`

**Variants and sizes.** Grouped results, recent items when empty, a no-results EmptyState line.

**States.** Item highlighted (`data-highlighted`, `menu-item-hover`) follows arrow keys and pointer. Opens like a Modal: scale 0.96 + fade (`duration-slow`, `ease-enter`) over the scrim.

**Tokens.** `palette-width`, `menu-bg`, `menu-border`, `radius-overlay`, `shadow-overlay`, `kbd-bg`, `kbd-text`

**Direction (LTR / RTL).** Text mirrors; key chips are always LTR.

**Accessibility.** Built from Base UI Dialog + Autocomplete: `role="dialog"` containing a combobox and listbox; the highlight is announced; Escape closes.

**Don't.** Not a replacement for visible navigation.

**React API.** `CommandPalette`, `CommandPaletteTrigger` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
