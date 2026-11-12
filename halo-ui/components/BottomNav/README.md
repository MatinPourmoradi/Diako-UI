# BottomNav

The mobile tab bar: up to five destinations with icon and label.

**When to use.** Below `bp-sm`, for the 3–5 top-level destinations. The Sidebar still opens as a Drawer for everything else.

**Anatomy.** `nav.hl-bottomnav` > `.hl-bottomnav__item[aria-current]` > `.hl-bottomnav__icon` + label

**Variants and sizes.** 3–5 items; an unread dot on the icon.

**States.** rest (`text-muted`), current (ink pill behind the icon, `text-primary` label), pressed.

**Tokens.** `bottomnav-height`, `touch-min`, `selected-bg`, `selected-text`, `topbar-bg`, `topbar-border`

**Direction (LTR / RTL).** Item order mirrors.

**Accessibility.** `<nav>` with labelled links; never icon-only.

**Don't.** More than five destinations go into a "More" sheet.

**React API.** `BottomNav` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
