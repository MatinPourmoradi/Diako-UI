# Drawer

A panel that slides in from the inline-end edge for filters, details and longer forms; also the mobile form of the Sidebar.

**When to use.** Record details beside a table, filter panels, create/edit forms too long for a Modal.

**Anatomy.** `.hl-overlay` + `.hl-drawer` > `.hl-drawer__header`, `.hl-drawer__body`, `.hl-drawer__footer`

**Variants and sizes.** Opens from inline-end (default) or `data-side="start"` (the Sidebar below `bp-lg`). Width `drawer-width`; full width below `bp-sm`. It floats `gap-bento` from the viewport edges with `radius-overlay` on all corners.

**States.** Enter: slides in from its edge (x multiplied by `--hl-dir`) over `duration-slow`, `ease-enter`; exit `duration-base`, `ease-exit`, via `data-starting-style` / `data-ending-style`. Body scrolls; header and footer stay fixed.

**Tokens.** `overlay-surface`, `shadow-overlay`, `radius-overlay`, `gap-bento`, `border-subtle`, `pad-overlay`, `drawer-width`, `z-modal`

**Direction (LTR / RTL).** Anchored with `inset-inline-end`, so it opens from the right in LTR and from the left in RTL; the slide animation must read the direction (`xPercent: dir === 'rtl' ? -100 : 100`).

**Accessibility.** Base UI Drawer: `role="dialog"`, focus trap, Escape, focus return. Set `swipeDirection` from the side and the direction: an inline-end drawer swipes `right` in LTR and `left` in RTL.

**Don't.** Don't cover more than half the viewport on desktop.

**React API.** `Drawer` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
