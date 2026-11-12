# Timeline

A vertical sequence of events with an icon disc, text and time.

**When to use.** Activity feeds, audit trails, order and request history.

**Anatomy.** `ol.hl-timeline` > `.hl-timeline__item` > `.hl-timeline__dot` (`--brand|success|danger|ink`) + `.hl-timeline__body` (text, `.hl-timeline__time`, optional `.hl-timeline__quote`)

**Variants and sizes.** Icon discs (default) · compact (8px dots) · grouped by day with a Divider label.

**States.** Static; new items fade down from the top with a 60ms stagger; "Load more" at the end.

**Tokens.** `border-subtle`, `bg-sunken`, `brand`, `success`, `danger`, `text-muted`, `radius-popover`

**Direction (LTR / RTL).** The rail is at inline-start (`inset-inline-start`). Times use the locale calendar.

**Accessibility.** An ordered list, newest first; times in `<time datetime>`.

**Don't.** Don't colour every dot: tone marks only state changes.

**React API.** `Timeline`, `TimelineItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
