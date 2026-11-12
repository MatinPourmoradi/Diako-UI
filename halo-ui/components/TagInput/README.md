# TagInput

A field that holds several values as removable chips.

**When to use.** Multi-select with free entry: recipients, labels, allowed domains.

**Anatomy.** `.hl-taginput` > `.hl-chip` (+ `.hl-chip__remove`)… + `input`

**Variants and sizes.** Free text (Enter or comma adds) · restricted to options (opens a Combobox list).

**States.** rest, focus-within (`shadow-focus`), invalid chip (danger soft Badge style), disabled. Backspace on an empty input selects the last chip.

**Tokens.** `radius-field-area`, `field-bg`, `field-border`, Chip tokens

**Direction (LTR / RTL).** Chips flow from inline-start and wrap; the input follows the last chip.

**Accessibility.** Each chip's remove button is labelled; the list is announced as "n selected".

**Don't.** Don't use for more than ~20 values: show a count and a manage dialog.

**React API.** `TagInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
