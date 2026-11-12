# IconButton

A square-to-circle Button holding one icon, with an optional unread dot.

**When to use.** Toolbars, table row actions, Topbar tools, close buttons.

**Anatomy.** `.hl-btn.hl-btn--icon` > `.hl-icon` (+ `.hl-btn__dot`)

**Variants and sizes.** Every Button variant and size. `soft` is the default in toolbars, `ghost` inside rows and cards.

**States.** Same as Button. The dot uses `brand` with a 2px halo in the colour of the surface the button sits on (`bg-surface` by default).

**Tokens.** Button tokens, `icon-md`, `radius-control`, `brand`

**Direction (LTR / RTL).** Mirror only directional icons with `.hl-icon--flip`. The dot sits at inline-end.

**Accessibility.** `aria-label` is required; pair with a Tooltip showing the same text.

**Don't.** Don't use an icon whose meaning needs a label; use a Button with text.

**React API.** `IconButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
