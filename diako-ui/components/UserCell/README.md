# UserCell

Avatar with a name and one line of meta, for table cells and lists.

**When to use.** Wherever a person appears in data: owner columns, assignees, approvers.

**Anatomy.** `.hl-user` > `.hl-avatar` + `.hl-user__text` (`__name`, `__meta`)

**Variants and sizes.** Avatar size sm (tables) or md (headers); meta may be role, email or team.

**States.** Static; may be wrapped in a Link or open a HoverCard.

**Tokens.** `avatar-bg`, `avatar-text`, `text-primary`, `text-muted`, `space-3`

**Direction (LTR / RTL).** Avatar at inline-start. Emails stay `dir="ltr"`.

**Accessibility.** The avatar is decorative when the name is present (`aria-hidden`).

**Don't.** Don't truncate the name before the meta.

**React API.** `UserCell` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
