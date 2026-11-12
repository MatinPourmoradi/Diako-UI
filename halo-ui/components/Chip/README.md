# Chip

A 32px selectable or removable pill for filters and multi-value input.

**When to use.** Filter bars above tables, selected values in a multi-select, quick presets.

**Anatomy.** `button.hl-chip[aria-pressed]` (+ icon, `.hl-chip__remove`)

**Variants and sizes.** Toggle chip (pressed = ink) · removable chip (× at inline-end) · with leading icon.

**States.** rest (`border-default`), hover (`bg-hover`), pressed (`bg-inverse`), focus, disabled.

**Tokens.** `bg-raised`, `border-default`, `bg-inverse`, `text-inverse`, `control-sm`, `radius-full`

**Direction (LTR / RTL).** The remove button is at inline-end.

**Accessibility.** Toggle chips are buttons with `aria-pressed`; the remove button has its own label ("Remove Windows").

**Don't.** Not a status indicator: that is Badge.

**React API.** `Chip` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
