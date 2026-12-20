# Button

Pill-shaped action. Ink (`primary`) is the default call to action; violet (`brand`) is reserved for the single promotional action of a view.

**When to use.** Any command. One `primary` per region; pair it with `secondary` or `ghost`.

**Anatomy.** `.hl-btn` + optional leading/trailing `.hl-icon`, `.hl-badge`, `.hl-spinner`

**Variants and sizes.** variant: `primary` (default) · `brand` · `secondary` · `soft` · `ghost` · `danger` · `link`. size: `sm` 32 · `md` 40 · `lg` 48. `.hl-btn--block` fills the row.

**States.** rest → hover (`--_bg-hover`) → pressed (`scale-press`, `duration-micro`) → focus-visible (`shadow-focus`) → loading (`data-loading`, spinner replaces the leading icon, width is kept) → disabled (`opacity-disabled`, no pointer events).

**Tokens.** `button-primary-bg`, `button-primary-bg-hover`, `button-primary-text`, `button-brand-*`, `button-secondary-*`, `button-soft-bg`, `button-ghost-hover`, `button-danger-*`, `control-sm|md|lg`, `pad-control-x`, `radius-control`, `scale-press`, `duration-micro`, type `label`

**Direction (LTR / RTL).** Icon order follows DOM order, so a leading icon is always at inline-start. Directional icons (arrows, chevron-right) get `.hl-icon--flip`.

**Accessibility.** Use `<button>`; `<a class="hl-btn">` only for navigation. Loading sets `aria-busy="true"` and keeps the label. Min target 32px.

**Don't.** Don't use `brand` and `primary` side by side. Don't use lime as a button fill. Don't truncate labels: keep them to one or two words.

**React API.** `Button` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
