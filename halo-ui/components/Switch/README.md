# Switch

A 40×24 toggle for settings that apply immediately.

**When to use.** Instant on/off settings. If the change needs a Save button, use Checkbox.

**Anatomy.** `label.hl-switch` > native `input[type=checkbox][role=switch]` + `.hl-switch__track` + label text

**Variants and sizes.** Label at inline-end (default) or a settings row with the switch pushed to inline-end.

**States.** off (`switch-track-off`), on (`selected-bg` track, `selected-text` thumb), pressed (thumb widens), focus, disabled. Thumb travels with `duration-base` + `ease-spring`.

**Tokens.** `switch-track-off`, `switch-thumb`, `selected-bg`, `selected-text`, `switch-width`, `switch-height`, `shadow-xs`, `radius-full`

**Direction (LTR / RTL).** The thumb rests at inline-start when off and moves to inline-end when on, so it mirrors in RTL with no extra code (`margin-inline-start`).

**Accessibility.** `role="switch"` + `aria-checked` via the native checkbox; the label states the setting, not the state.

**Don't.** Don't label it "On/Off".

**React API.** `Switch` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
