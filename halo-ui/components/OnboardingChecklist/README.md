# OnboardingChecklist

A card that lists setup steps with progress and one clear next action.

**When to use.** First days in a new workspace, shown on the dashboard until complete or dismissed.

**Anatomy.** Card > header (title, count, ProgressRing sm) + `ul.hl-checklist` > `.hl-checklist__item` (`data-done`, `aria-current="step"`) > `.hl-checklist__mark`, `.hl-checklist__body`, action

**Variants and sizes.** 3–6 steps; dismissible.

**States.** todo, current (`bg-sunken` row with the action Button), done (lime check, struck title). Completing a step pops the check with `ease-spring`; at 100% the card fades out (`duration-base`) and a Toast confirms.

**Tokens.** `success`, `on-success`, `border-strong`, `bg-sunken`, `progress-fill`, `radius-popover`

**Direction (LTR / RTL).** Marks at inline-start, action at inline-end.

**Accessibility.** A list; done state is text ("completed") for screen readers, not only the strike-through.

**Don't.** Don't block the panel behind it.

**React API.** `OnboardingChecklist` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
