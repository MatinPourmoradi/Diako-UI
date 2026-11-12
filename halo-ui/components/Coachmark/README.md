# Coachmark

An ink popover that points at a feature during a product tour.

**When to use.** First-run tours of 3–5 steps and announcing one new feature.

**Anatomy.** `.hl-popover.hl-coach` > title, text, `.hl-coach__foot` (`.hl-coach__dots`, Skip, Next)

**Variants and sizes.** Tour step (dots + Skip/Next) · single tip (Got it).

**States.** The target gets a `shadow-focus` ring; steps cross-fade and the card glides to the next target (`duration-slow`).

**Tokens.** `bg-inverse`, `text-inverse`, `bg-surface`, `radius-popover`, `shadow-popover`

**Direction (LTR / RTL).** Mirrors; Next arrows flip.

**Accessibility.** Non-modal dialog; Escape ends the tour; progress is announced ("Step 2 of 4").

**Don't.** Never auto-start a tour on every visit.

**React API.** `Coachmark`, `Tour` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
