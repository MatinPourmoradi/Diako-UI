# Stepper

Shows progress through a fixed sequence of steps.

**When to use.** Multi-step forms and onboarding (3–6 steps). Horizontal above the form, vertical beside it.

**Anatomy.** `ol.hl-stepper` > `li.hl-step` (`data-status="done|error"`, `aria-current="step"`) > `.hl-step__top` (`__dot`, `__line`), `.hl-step__title`, description

**Variants and sizes.** Horizontal (default) · `.hl-stepper--vertical`. Numbered dots; done shows a check.

**States.** upcoming (outlined dot), current (`selected-bg` dot + description), done (filled dot + filled connector), error (`danger` dot). The connector fills with `scaleX` from inline-start over `duration-slow`.

**Tokens.** `selected-bg`, `selected-text`, `border-strong`, `border-subtle`, `danger`, `border-thick`

**Direction (LTR / RTL).** Steps run from inline-start; numerals follow the locale.

**Accessibility.** `<ol>` with `aria-current="step"`; done steps are links back when navigation is allowed.

**Don't.** Don't use for more than six steps or for non-linear sections (use Tabs).

**React API.** `Stepper`, `Step` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
