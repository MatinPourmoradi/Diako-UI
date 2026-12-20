# BottomSheet

A panel that rises from the bottom edge on small screens, replacing menus, popovers and small dialogs.

**When to use.** Below `bp-sm`: row actions, filters, pickers, confirmations.

**Anatomy.** `.hl-overlay` > `.hl-sheet` > `.hl-sheet__grabber`, `.hl-sheet__title`, content or `.hl-sheet__actions` (`.hl-menu__item` at `touch-min`), Cancel

**Variants and sizes.** Action list · form · half/full height through Base UI Drawer `snapPoints` (e.g. `[0.5, 1]`).

**States.** Enter: `translateY(100%) → 0` (`duration-slow`, `ease-enter`) via `data-starting-style`; swipe down to dismiss (Base UI Drawer, `swipeDirection="down"`).

**Tokens.** `overlay-surface`, `radius-overlay` (top corners), `shadow-overlay`, `sheet-max`, `touch-min`, `pad-overlay`

**Direction (LTR / RTL).** Content mirrors; the sheet itself is centred.

**Accessibility.** Modal dialog rules; the grabber is decorative and there is always a visible Cancel.

**Don't.** Don't use on desktop: use DropdownMenu, Popover or Modal.

**React API.** `BottomSheet` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
