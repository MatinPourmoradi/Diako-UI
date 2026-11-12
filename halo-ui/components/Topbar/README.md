# Topbar

The bar above the content (`topbar-height`), drawn as a quiet tile floating on `page-bg`: sidebar toggle, global search, context switcher, notifications and the user avatar.

**When to use.** One per AppShell. Keep it to global tools; page-level actions belong in PageHeader.

**Anatomy.** `.hl-topbar` > controls, `.hl-topbar__spacer`, `.hl-topbar__search`, `.hl-context` (context switcher pill)

**Variants and sizes.** Search may be omitted or replaced by a Breadcrumb. `.hl-context` is the workspace / product switcher.

**States.** Icon buttons carry a `.hl-btn__dot` for unread state. Sticky by default in the shell.

**Tokens.** `topbar-height`, `topbar-bg` (= `tile-quiet-bg`), `topbar-border` (transparent by default), `radius-tile`, `pad-tile`, `bg-raised` (controls sitting on it)

**Direction (LTR / RTL).** Order follows reading direction: toggle and search at inline-start, account at inline-end. The panel icon mirrors (`.hl-icon--flip`).

**Accessibility.** `<header>`; every icon-only button has `aria-label`; the unread dot is announced through the label ("Notifications, 3 unread").

**Don't.** Don't exceed five controls on the end side.

**React API.** `Topbar`, `ContextSwitcher` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
