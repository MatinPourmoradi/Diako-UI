# Chip

A selectable or removable pill (22, 32 or 40px) for filters and multi-value input.

**When to use.** Filter bars above tables, selected values in a multi-select, quick presets.

**Anatomy.** `button.hl-chip[aria-pressed]` (+ icon, `.hl-chip__remove`)

**Variants and sizes.** Sizes `sm` 22 · `md` 32 (default) · `lg` 40. Variants `outline` (default) · `solid` · `soft` · `dot`. Tones `neutral` · `brand` · `success` · `warning` · `danger` · `info`. Radius `full` (default) · `md` · `sm` · `none`. Toggle chip (pressed = ink) · removable chip (× at inline-end) · leading icon, avatar, or trailing icon.

**States.** rest (`border-default`), hover (`bg-hover`, toggle chips only), pressed (`bg-inverse`), focus, disabled.

**Tokens.** `bg-raised`, `border-default`, `bg-inverse`, `text-inverse`, `badge-height`, `control-sm`, `control-md`, `radius-full`, tone fills (`bg-{tone}`, `{tone}-subtle`, `{tone}-ink`)

**Direction (LTR / RTL).** The remove button is at inline-end.

**Accessibility.** Toggle chips are buttons with `aria-pressed`; the remove button has its own label ("Remove Windows").

**Don't.** Not a status indicator: that is Badge.

**React API.** `Chip` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
