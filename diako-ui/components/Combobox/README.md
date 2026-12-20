# Combobox

A text field that filters a list of options as you type.

**When to use.** Choosing from long lists (users, computers, cities) and async search.

**Anatomy.** `.hl-input` (search icon, input, clear or chevron) + `.hl-menu[role=listbox]` > `.hl-menu__item` with `<mark>` on the match, or `.hl-menu__empty`

**Variants and sizes.** Single value · with avatar/description rows · async (Spinner at inline-end) · creatable ("Create ‘x’").

**States.** closed, open, option highlighted, selected (check at inline-end), loading, no results.

**Tokens.** Input and DropdownMenu tokens

**Direction (LTR / RTL).** Menu aligns to the field's start edge; matches are bold, never coloured.

**Accessibility.** Base UI Combobox: `role="combobox"` + `aria-expanded` + `aria-controls` + active-descendant highlight.

**Don't.** Under seven options use Select.

**React API.** `Combobox` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
