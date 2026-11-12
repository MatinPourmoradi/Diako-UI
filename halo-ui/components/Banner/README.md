# Banner

A full-width strip above the shell for product-wide announcements and system state.

**When to use.** Maintenance windows, trial ending, degraded service, a new release. Page-level messages are Alerts.

**Anatomy.** `.hl-banner` (`--brand|accent|warning|danger`, `--inset`) > icon, `.hl-banner__text` (+ link), dismiss IconButton

**Variants and sizes.** Ink (default) · tones · `--inset` (rounded, inside the content column).

**States.** Static. Dismiss uses the same fade-then-collapse as Alert (`.hl-collapse`), and the dismissal is remembered.

**Tokens.** `bg-inverse`, `text-inverse`, `brand`, `accent`, `warning`, `danger`, `on-*`, `radius-popover` (inset), `pad-page-x`

**Direction (LTR / RTL).** Text centred; dismiss at inline-end.

**Accessibility.** `role="status"` (or `alert` for outages); the link is real text, the dismiss button is labelled.

**Don't.** One banner at a time. Never for marketing inside a work panel more than once.

**React API.** `Banner` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
