# Popover

A floating panel anchored to a trigger, for a little extra content or a small form.

**When to use.** Quick edits, filter options, help text with an action. Lists of actions are a DropdownMenu.

**Anatomy.** `.hl-popover` > `.hl-popover__title`, `.hl-popover__text` or fields, `.hl-popover__actions`

**Variants and sizes.** Informational · with form fields · with actions.

**States.** Opens on click; scales from 0.96 and fades from `--transform-origin` (`duration-base`, `ease-enter`) via `data-starting-style`; closes on outside click and Escape.

**Tokens.** `popover-width`, `menu-bg`, `menu-border`, `radius-popover`, `shadow-popover`, `z-dropdown`

**Direction (LTR / RTL).** Placement uses logical sides; actions at inline-end.

**Accessibility.** Base UI Popover: a non-modal dialog labelled by its title; focus moves in and returns to the trigger.

**Don't.** Not on hover for interactive content. Don't stack popovers.

**React API.** `Popover` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
