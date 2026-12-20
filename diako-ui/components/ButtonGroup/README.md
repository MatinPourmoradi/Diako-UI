# ButtonGroup

Buttons joined into one control: a split button (action + menu) or a set of related toggles.

**When to use.** A default action with alternatives (Export ▾), or 2–4 tightly related actions.

**Anatomy.** `.hl-btn-join` > `.hl-btn`…; `.hl-btn-join--split` for action + chevron

**Variants and sizes.** Split (primary or secondary) · toggle group (`aria-pressed`).

**States.** Each segment has Button states; the pressed toggle takes `selected-bg`.

**Tokens.** `radius-control`, `selected-bg`, `button-secondary-border`

**Direction (LTR / RTL).** Outer corners use logical radii, so the rounded ends swap sides in RTL.

**Accessibility.** `role="group"` + `aria-label`; the menu half has its own label ("More export options").

**Don't.** Don't join unrelated actions. Max four segments.

**React API.** `ButtonGroup`, `SplitButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
