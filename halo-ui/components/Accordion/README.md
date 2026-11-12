# Accordion

Stacked headings that expand to reveal their content.

**When to use.** FAQs, advanced settings, long detail pages with optional sections.

**Anatomy.** `.hl-accordion` > `details.hl-accordion__item` > `summary.hl-accordion__trigger` (text + chevron) + `.hl-accordion__panel`

**Variants and sizes.** Hairline list (default) · `.hl-accordion--card` (boxed items) · single-open or multi-open.

**States.** collapsed, hover (`brand-text` title), expanded (chevron 180°; the panel height animates through Base UI's `--accordion-panel-height` over `duration-base`, a documented layout animation), focus, disabled.

**Tokens.** `border-subtle`, `text-primary`, `text-secondary`, `brand-text`, `card-bg`, `radius-card`

**Direction (LTR / RTL).** Chevron at inline-end; it rotates, it does not mirror.

**Accessibility.** Base UI Accordion: each trigger is a button with `aria-expanded` + `aria-controls`; the heading level wraps the trigger.

**Don't.** Don't hide content users need on every visit.

**React API.** `Accordion`, `AccordionItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
