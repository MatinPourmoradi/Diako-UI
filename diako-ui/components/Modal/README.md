# Modal

A centred dialog over a scrim for a short, focused task or a confirmation.

**When to use.** Confirming destructive actions, short forms (≤ 5 fields), choices that block the page. Longer tasks go in a Drawer or a page.

**Anatomy.** `.hl-overlay` > `.hl-modal` > `.hl-modal__header` (`__title`, `__desc`, close), `.hl-modal__body`, `.hl-modal__footer`

**Variants and sizes.** size `sm` 400 · md 480 (`modal-width`) · `lg` 640. Destructive confirm uses a `danger` Button.

**States.** Enter: scrim fades (`duration-base`); dialog scales 0.96 → 1 and fades (`duration-slow`, `ease-enter`) via `data-starting-style`. Exit via `data-ending-style` (`duration-base`, `ease-exit`). Body scroll locked; body scrolls inside when tall.

**Tokens.** `bg-overlay`, `overlay-surface`, `shadow-overlay`, `radius-overlay`, `pad-overlay`, `modal-width`, `z-overlay`, `z-modal`, type `h3`

**Direction (LTR / RTL).** Footer actions sit at inline-end with the confirming action last in reading order; the close button is at inline-end of the header.

**Accessibility.** Base UI Dialog: labelled by its title, focus trapped, Escape and scrim click close, focus returns to the trigger. Destructive confirmations use ConfirmDialog (Base UI AlertDialog).

**Don't.** Never open a modal from a modal. Don't use for success messages (Toast).

**React API.** `Modal` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
