# PasswordInput

A password field with a show/hide toggle and an optional four-step strength meter.

**When to use.** Sign-in (toggle only) and set-password forms (toggle + strength + rules).

**Anatomy.** `.hl-input` > lock icon, `input[type=password]`, toggle IconButton; `.hl-strength[data-level="1-4"]` > 4 × `i`; hint text names the level

**Variants and sizes.** With or without strength meter.

**States.** Input states; strength 1 weak (`danger`), 2 fair (`warning`), 3 good (`info`), 4 strong (`chart-positive`), always with the word.

**Tokens.** Input tokens, `progress-track`, `danger`, `warning`, `info`, `chart-positive`

**Direction (LTR / RTL).** The value is always `dir="ltr"`; the toggle stays at inline-end.

**Accessibility.** Toggle is a button with `aria-pressed` and a label that states the action; strength text is `aria-live="polite"`.

**Don't.** Never block paste. Don't show strength on sign-in.

**React API.** `PasswordInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
