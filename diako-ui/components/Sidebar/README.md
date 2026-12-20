# Sidebar

Vertical navigation rail with sections, nested items, counts and a user footer; collapses to an icon rail.

**When to use.** Primary navigation of a panel. Group at most 7 items per section; nest one level only.

**Anatomy.** `.hl-sidebar` > `.hl-sidebar__brand`, `.hl-sidebar__section` (`.hl-sidebar__label`, `.hl-nav-item`, `.hl-nav-sub`), `.hl-sidebar__spacer`, `.hl-sidebar__footer`

**Variants and sizes.** `data-collapsed="true"` → `sidebar-width-collapsed` icon rail (labels move into Tooltips). Re-skin through the `sidebar-*` tokens only: point `sidebar-bg` at `bg-inverse` and `sidebar-text` at `text-inverse` for a dark rail, or give `sidebar-border` the value of `border-subtle` for a ruled layout.

**States.** Nav item: rest (`sidebar-text`), hover (`sidebar-item-hover`), active `aria-current="page"` (ink pill: `sidebar-item-active` + `sidebar-item-active-text`), expanded `aria-expanded`, disabled `aria-disabled`, focus (`shadow-focus`). A sub-item's active state is the hover fill + 600 weight, so one ink pill marks the section.

**Tokens.** `sidebar-bg` (= `page-bg`), `sidebar-border` (transparent by default), `sidebar-text`, `sidebar-item-hover`, `sidebar-item-active`, `sidebar-item-active-text`, `sidebar-width`, `sidebar-width-collapsed`, `nav-item-height`, `radius-control`, `radius-card` (user footer)

**Direction (LTR / RTL).** The sub-list guide is `border-inline-start`; chevrons rotate, they don't mirror. Section labels drop uppercase tracking in Persian.

**Accessibility.** `<nav>` per section, `aria-current="page"` on the active link, `aria-expanded` on group toggles, visible labels or `aria-label` + Tooltip when collapsed.

**Don't.** Don't use brand violet for the active item: ink marks selection, violet marks data. Don't put more than one badge on an item.

**React API.** `Sidebar`, `SidebarSection`, `NavItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
