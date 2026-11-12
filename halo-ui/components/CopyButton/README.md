# CopyButton

A read-only value with a one-tap copy action and a confirmed state.

**When to use.** API keys, IDs, invite links, hostnames.

**Anatomy.** `.hl-copy` > `.hl-copy__value` + IconButton; `data-copied="true"` for 2s after copying

**Variants and sizes.** Field form (value + button) or a bare IconButton next to text.

**States.** rest, hover, copied (button turns `success` with a check for 2s, then reverts).

**Tokens.** `field-bg-soft`, `radius-field`, `success`, `on-success`, `font-mono`

**Direction (LTR / RTL).** The value is always LTR mono; the button sits at inline-end.

**Accessibility.** Button label switches to "Copied" and is announced via `aria-live="polite"`.

**Don't.** Don't truncate values the user must verify by eye; wrap instead.

**React API.** `CopyButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
