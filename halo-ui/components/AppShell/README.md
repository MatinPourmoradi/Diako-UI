# AppShell

The page frame of every panel: a Sidebar on the inline-start side, a Topbar, and a scrolling content column.

**When to use.** Wrap every authenticated route in one AppShell. The sidebar follows the document direction automatically (left in LTR, right in RTL); set `sidebar="end"` only when a product wants it on the opposite side.

**Anatomy.** `.hl-shell` > `.hl-sidebar` + `.hl-shell__main` > `.hl-topbar` + `.hl-shell__content`

**Variants and sizes.** `data-sidebar="end"` flips the sidebar to inline-end. `.hl-shell--inset` puts the whole main column on one `bg-surface` panel with `radius-overlay` instead of separate tiles.

**States.** Sidebar expanded / collapsed (`sidebar-width` ↔ `sidebar-width-collapsed`, the documented layout animation in MOTION.md). At and above `bp-lg` the sidebar is docked; below `bp-lg` it leaves the flow and opens as a Drawer from inline-start; below `bp-sm` a BottomNav carries the top-level destinations as well.

**Tokens.** `page-bg`, `gap-bento`, `radius-tile`, `tile-bg`, `tile-quiet-bg`, `content-max`, `topbar-height`, `sidebar-width`, `sidebar-width-collapsed`, `bp-lg`

**Direction (LTR / RTL).** Never write `left`/`right`. The shell is a flex row, so `dir` on `<html>` moves the sidebar; borders use `border-inline-end`.

**Accessibility.** `<aside aria-label>` for the sidebar, `<header>` for the topbar, one `<main>`. Provide a skip-link to `<main>` as the first focusable element.

**Don't.** Don't nest shells. Don't put page titles in the Topbar: PageHeader owns them.

**React API.** `AppShell` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
