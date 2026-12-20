# Spinner

An indeterminate ring (or three dots) that says work is in progress.

**When to use.** Inside Buttons, at the end of a Combobox, in a LoadingOverlay; dots for "typing"/streaming.

**Anatomy.** `i.hl-spinner` (`--lg`, `--brand`) · `.hl-loading` (spinner + text) · `.hl-dots` > 3 × `i`

**Variants and sizes.** 16px (in controls) · 32px (overlays) · dots.

**States.** Spins at 0.7s linear while loading (an allowed loop); static ring under reduced motion. Dots bounce while generating or streaming (an allowed loop) and stop when it ends.

**Tokens.** `brand`, `text-secondary`, `radius-full`

**Direction (LTR / RTL).** Rotation direction does not change with direction.

**Accessibility.** `role="status"` with visible or `aria-label` text ("Loading sessions").

**Don't.** Over one second of content loading: use Skeleton instead. Never a full-page spinner.

**React API.** `Spinner` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
