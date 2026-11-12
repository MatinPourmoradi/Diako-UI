# TopNav

Horizontal main navigation: brand, ink-pill links, and account tools in one 72px bar. The sidebar-less shell of the reference dashboard.

**When to use.** Panels with seven or fewer top-level sections, or marketing-adjacent customer portals. Use Sidebar when sections nest or exceed seven.

**Anatomy.** `.hl-topnav` > `.hl-topnav__brand`, `.hl-topnav__nav` > `.hl-topnav__link[aria-current]`, `.hl-topnav__end`

**Variants and sizes.** Links centred (default) or start-aligned (`justify-content: flex-start` on the nav). Below `bp-lg` the links move into the Drawer; below `bp-sm` the top-level ones also go to a BottomNav.

**States.** Link: rest (`text-secondary`), hover (`bg-hover`), current (`selected-bg` pill), focus.

**Tokens.** `topnav-height`, `topbar-bg`, `topbar-border`, `selected-bg`, `selected-text`, `radius-control`, `pad-page-x`

**Direction (LTR / RTL).** Brand at inline-start, account at inline-end; link order mirrors.

**Accessibility.** `<header>` + `<nav aria-label>`; `aria-current="page"` on the active link.

**Don't.** Don't combine with a Sidebar that repeats the same links.

**React API.** `TopNav` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
