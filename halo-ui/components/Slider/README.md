# Slider

A draggable thumb on a track for choosing a value or a range.

**When to use.** Approximate values where the position matters more than the number: thresholds, volume, price range.

**Anatomy.** `.hl-slider` (`--_a`, `--_b` in %) > `.hl-slider__track` > `.hl-slider__fill` + `.hl-slider__thumb` (`--a` for the range start); `.hl-slider-row` adds label, value and scale

**Variants and sizes.** Single · range (two thumbs) · `.hl-slider--ink` · with value Tooltip while dragging.

**States.** rest, hover (thumb scales to `scale-hover`: one of two documented hover-scale exceptions), dragging (Tooltip visible), focus (`shadow-focus` on thumb), disabled.

**Tokens.** `progress-track`, `progress-fill`, `switch-thumb`, `shadow-thumb`, `progress-height`, `scale-hover`

**Direction (LTR / RTL).** Positions use `inset-inline-start`, so the minimum is on the right in RTL and the fill grows leftward.

**Accessibility.** Base UI Slider: each thumb is `role="slider"` with value, min, max and `aria-valuetext` including units; arrow keys step (Left/Right follow direction), Page keys jump.

**Don't.** Don't use when an exact number is required: pair with NumberInput or use it alone.

**React API.** `Slider` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
