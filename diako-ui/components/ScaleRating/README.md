# ScaleRating

Five discs holding dots of growing size: a rating scale without stars or faces.

**When to use.** Quick sentiment and satisfaction prompts inside a tile; effort or confidence scales.

**Anatomy.** `.hl-scale[role=radiogroup]` > 5 × `button.hl-scale__btn[role=radio][aria-checked]` > `i`; `.hl-scale-row` adds end labels

**Variants and sizes.** 5 steps; end labels ("Not at all" … "Very").

**States.** Hover: disc scales to `scale-hover` (one of two documented hover-scale exceptions) and its ring darkens. Selected: disc turns `selected-bg`, the dot turns `gauge-arc` and pops with `ease-spring`. Submitting swaps the tile to a thank-you line.

**Tokens.** `rate-disc`, `ring-border`, `selected-bg`, `gauge-arc`, `tile-bg`

**Direction (LTR / RTL).** Small-to-large runs from inline-start.

**Accessibility.** A radio group with a visible question as its label; each disc has a word label ("Good"), not a number alone.

**Don't.** Don't use colour (red–green) to encode the scale.

**React API.** `ScaleRating` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
