# Rating

Five stars for showing or collecting a score.

**When to use.** Feedback forms, satisfaction scores, review lists.

**Anatomy.** `.hl-rating` > 5 × `button` (input) or `span` (read-only) with `data-on`, optional `.hl-rating__value`

**Variants and sizes.** Input or read-only; amber (default) or `.hl-rating--ink`.

**States.** Hover previews up to the pointed star; selected stars `warning`; empty `border-default`.

**Tokens.** `warning`, `border-default`, `text-primary`, `text-secondary`

**Direction (LTR / RTL).** Stars fill from inline-start.

**Accessibility.** Input form is a radio group ("1 star"…"5 stars"); read-only is `role="img"` with the score. Always show the number beside read-only stars.

**Don't.** Don't use half stars for input.

**React API.** `Rating` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
