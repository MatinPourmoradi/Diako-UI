# ProfileHeader

The top of a person or entity page: large avatar, name with status, meta row and actions.

**When to use.** User, customer, device and organisation detail pages.

**Anatomy.** `.hl-profile` > Avatar (xl), `.hl-profile__text` (`__name` + Badge, `__meta` items with icons), `.hl-profile__actions`

**Variants and sizes.** With Tabs directly underneath (use `.hl-page-header--plain` spacing).

**States.** Static; wraps to a column below `bp-md`.

**Tokens.** `avatar-xl`, `avatar-bg`, type `h2` (Persian `fa-h2`), `text-secondary`, `gap-inline`

**Direction (LTR / RTL).** Avatar at inline-start, actions at inline-end. Emails stay LTR.

**Accessibility.** The name is the page `<h1>`.

**Don't.** Max two actions plus a "more" menu.

**React API.** `ProfileHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
