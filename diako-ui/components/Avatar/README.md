# Avatar

A circle showing a person's photo or initials, with optional presence dot; stacks into a group.

**When to use.** User in Topbar and Sidebar footer, table cells, assignee lists.

**Anatomy.** `.hl-avatar` > `img` or initials, `.hl-avatar__status`; `.hl-avatar-group` to stack

**Variants and sizes.** size `xs` 24 · `sm` 32 · md 40 · `lg` 56. tone: brand tint (default) · `neutral` · `inverse` (for the "+3" overflow).

**States.** Presence: online (`success`), away (`warning`), offline (`border-strong`).

**Tokens.** `avatar-bg`, `avatar-text`, `bg-sunken`, `bg-inverse`, `radius-avatar`, `avatar-xs|sm|md|lg|xl`, halo in the colour of the surface behind (`bg-surface` by default)

**Direction (LTR / RTL).** Groups overlap toward inline-start (`margin-inline-start`); the status dot sits at inline-end. Persian initials use the first letters joined with ZWNJ.

**Accessibility.** `alt` with the person's name on images; initials avatars get `aria-label`. Presence is announced in text nearby.

**Don't.** Don't crop logos into avatars.

**React API.** `Avatar`, `AvatarGroup` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
