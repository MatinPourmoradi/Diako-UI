# StatusDot

An 8px dot with a word, the quietest way to show state.

**When to use.** Dense tables and lists where a Badge per row is too loud; live/online indicators.

**Anatomy.** `.hl-dot` (`--success|warning|danger|info|brand`, `--pulse`) + text

**Variants and sizes.** Tones; `--pulse` with `data-live="true"` for a live state.

**States.** Static. `--pulse` loops only while `data-live="true"` (an allowed loop: the state is live); remove the attribute and it stops. Static under reduced motion.

**Tokens.** `chart-positive`, `warning`, `danger`, `info`, `brand`, `border-strong`

**Direction (LTR / RTL).** Dot at inline-start.

**Accessibility.** Always paired with text; the dot is decorative.

**Don't.** Never a dot alone.

**React API.** `StatusDot` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
