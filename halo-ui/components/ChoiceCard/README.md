# ChoiceCard

A large radio or checkbox option drawn as a card with title, description and a trailing value.

**When to use.** Choosing a plan, role, template or shipping method: 2–4 options that deserve a sentence each.

**Anatomy.** `label.hl-choice` > native `input`, `.hl-check__box`, `.hl-choice__body` (`__title`, `__desc`), `.hl-choice__end`

**Variants and sizes.** Radio (single) or checkbox (multi); stacked or in a Grid.

**States.** rest (`border-default`), hover (`border-strong`), checked (2px `selected-bg` outline + filled disc), focus, disabled.

**Tokens.** `card-bg`, `border-default`, `selected-bg`, `selected-text`, `radius-card`, `pad-card-compact`

**Direction (LTR / RTL).** Indicator at inline-start, trailing value at inline-end.

**Accessibility.** Native inputs inside a `<fieldset>` with a `<legend>`; the whole card is the label.

**Don't.** Don't put other interactive elements inside a choice card.

**React API.** `ChoiceCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
