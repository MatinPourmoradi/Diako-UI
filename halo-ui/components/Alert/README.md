# Alert

An inline message on a tinted ground with icon, title, text and optional actions.

**When to use.** Page- or section-level information that should stay visible: a failed sync, a pending approval, a policy notice.

**Anatomy.** `.hl-alert` > `.hl-icon`, `.hl-alert__body` (`__title`, `__text`, `__actions`), dismiss IconButton

**Variants and sizes.** tone: neutral (default) · `info` · `success` · `warning` · `danger` · `brand`.

**States.** Static. Dismiss: the alert fades out (`duration-fast`), then its `.hl-collapse` wrapper closes with `grid-template-rows: 1fr → 0fr` (`duration-base`) and it is removed: a documented layout animation (MOTION.md rule 1).

**Tokens.** `*-subtle` ground, `*-text` icon in a `bg-raised` disc, `text-primary` title, `text-secondary` body, `radius-popover`, `space-4`

**Direction (LTR / RTL).** Icon at inline-start, dismiss at inline-end.

**Accessibility.** `role="alert"` for errors that need attention, `role="status"` otherwise. Each tone has its own icon, so meaning never rests on colour.

**Don't.** No coloured side stripe. Don't stack more than two alerts; summarise.

**React API.** `Alert` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
