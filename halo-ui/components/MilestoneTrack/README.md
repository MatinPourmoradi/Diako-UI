# MilestoneTrack

Flags on stems along a ruler: a few dated milestones, the current one in violet, the next one outlined.

**When to use.** Releases, audit dates, contract renewals, project phases: 2–6 points in time.

**Anatomy.** `.hl-milestones` > `.hl-milestone` (`--_x` position %, `--_h` stem height, `data-on`, `data-next`) > `.hl-milestone__flag` + `.hl-milestone__stem`

**Variants and sizes.** Past (grey), current (`brand`), next (outlined flag, dashed stem). Vary stem heights so flags don't collide.

**States.** First view: stems grow up (`scaleY` from the base) and flags fade in from left to right, `stagger-step` × 2 apart.

**Tokens.** `brand`, `on-brand`, `border-strong`, `bg-sunken`, `tile-bg`

**Direction (LTR / RTL).** Time runs left-to-right in both directions; flag labels use locale dates.

**Accessibility.** A list of dated events in the DOM (`<ol>` with `<time>`); the drawing is decorative on top.

**Don't.** More than six milestones: use Timeline.

**React API.** `MilestoneTrack` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
