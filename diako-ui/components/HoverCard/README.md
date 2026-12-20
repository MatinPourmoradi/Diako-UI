# HoverCard

A preview card that appears when pointing at a person or record link.

**When to use.** Peeking at a user, computer or request from a table without leaving the page.

**Anatomy.** `.hl-popover` > UserCell (md Avatar), `.hl-popover__text`, `.hl-popover__stats`, optional action

**Variants and sizes.** Person · record.

**States.** Opens after 500ms hover or on focus; closes 200ms after leaving; fades and shifts `travel-sm` (Base UI PreviewCard).

**Tokens.** Popover tokens (`radius-popover`, `shadow-popover`, `menu-bg`) + `avatar-bg`, `text-muted`

**Direction (LTR / RTL).** Mirrors; emails stay LTR.

**Accessibility.** Supplementary only: everything in it is reachable on the linked page. Opens on focus too.

**Don't.** No forms or destructive actions inside.

**React API.** `HoverCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
