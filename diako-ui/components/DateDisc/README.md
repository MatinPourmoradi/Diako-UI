# DateDisc

The day number in a hairline ring with the weekday and month beside it.

**When to use.** HeroBand, calendar headers, schedule tiles, the head of a daily report.

**Anatomy.** `.hl-datedisc` (`--sm`) > `.hl-datedisc__num` + `.hl-datedisc__text` (weekday + `<span>` month)

**Variants and sizes.** 88px (default) · 56px.

**States.** At midnight the number cross-fades: the old one moves up `travel-sm` and fades, the new one rises in (`duration-base`).

**Tokens.** `datedisc`, `ring-border`, type `stat`, `text-muted`

**Direction (LTR / RTL).** Disc at inline-start. Persian uses Jalali day and month with Persian digits.

**Accessibility.** Wrap in `<time datetime>`; the full date is visually hidden text inside it (`aria-label` is not allowed on `<time>`).

**Don't.** Not a button: to open a calendar, pair it with a RingButton.

**React API.** `DateDisc` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
