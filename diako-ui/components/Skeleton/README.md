# Skeleton

A shimmering placeholder in the shape of the content that is loading.

**When to use.** First load of cards, tables and charts when it takes more than 300ms. Under that, show nothing.

**Anatomy.** `.hl-skel` (line) · `.hl-skel--title` · `.hl-skel--circle` · `.hl-skel--block`; set `inline-size` inline

**Variants and sizes.** Line, title, circle, block.

**States.** Shimmer runs 1.4s linear while loading and stops the frame data arrives (an allowed loop); static under `prefers-reduced-motion`.

**Tokens.** `skeleton-base`, `skeleton-shine`, `radius-full`, `radius-card` (block)

**Direction (LTR / RTL).** Lay skeletons out with the same logical layout as the real content.

**Accessibility.** Container gets `aria-busy="true"`; skeletons are `aria-hidden`.

**Don't.** Don't use a spinner and a skeleton together.

**React API.** `Skeleton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
