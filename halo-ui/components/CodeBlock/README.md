# CodeBlock

Monospaced code or logs on a sunken ground, with a filename bar and copy; plus the inline code chip.

**When to use.** API examples, config snippets, log excerpts, raw payloads.

**Anatomy.** `.hl-code` > `.hl-code__head` (label + copy IconButton) + `pre`; token spans `.t-k` keyword, `.t-s` string, `.t-n` number, `.t-c` comment; inline `.hl-code-inline`

**Variants and sizes.** With or without header; wrapped or horizontally scrolling.

**States.** Copy button shows the CopyButton confirmed state.

**Tokens.** `code-bg`, `code-text`, `brand-text`, `success-text`, `info-text`, `text-muted`, `radius-card` (block), `radius-check` (inline), type `code`

**Direction (LTR / RTL).** Code is always LTR and left-aligned, in every locale.

**Accessibility.** `<pre><code>`; the scroll area is focusable; syntax colour is never the only cue.

**Don't.** Don't put prose in mono. Don't exceed ~20 visible lines without collapse.

**React API.** `CodeBlock`, `Code` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
