# FloatingRail

A pill-shaped dock of round buttons that floats beside or under content.

**When to use.** Quick actions beside a bento (add, share, filter), a view switcher under a chart, a compact tool palette.

**Anatomy.** `.hl-rail` (`--row`) > `.hl-rail__btn` (`aria-pressed` / `aria-current`), `.hl-rail__sep`, `.hl-rail__grow`

**Variants and sizes.** Vertical (default) · horizontal. May hold a RingButton at one end as the primary action.

**States.** Button: rest, hover (`bg-hover`), pressed (scale), selected (`selected-bg`). The selected disc glides between buttons (shared-layout move, `duration-slow`, `ease-expo`).

**Tokens.** `tile-bg`, `selected-bg`, `selected-text`, `bg-hover`, `radius-full`

**Direction (LTR / RTL).** A vertical rail sits at the inline-start edge of the grid; a horizontal rail's order mirrors.

**Accessibility.** `role="toolbar"` with `aria-label`; arrow keys move focus; every button is labelled and has a Tooltip.

**Don't.** Max six buttons. Not a replacement for the Sidebar.

**React API.** `FloatingRail`, `RailButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
