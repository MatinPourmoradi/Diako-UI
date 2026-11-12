# CtaButton

The signature call to action: a pill with its arrow in a contrasting disc that slides forward on hover.

**When to use.** The one forward-moving action of a view: "Review requests", "Continue", "See plans". Ordinary commands stay Buttons.

**Anatomy.** `button.hl-cta` (`--brand|accent`, `--md`) > label + `.hl-cta__disc` > arrow icon (`.hl-icon--flip`)

**Variants and sizes.** Ink (default) · brand · accent (on ink or brand tiles) · sizes 40 / 48.

**States.** Hover: the disc slides `travel-sm` toward inline-end (`duration-base`, `ease-expo`). Press: whole pill scales to `scale-press` (`duration-micro`). Optional GSAP magnetic pull, max 6px, `pointer: fine` only.

**Tokens.** `button-primary-bg`, `button-primary-text`, `button-brand-bg`, `accent`, `on-accent`, `radius-control`, `control-lg`, `travel-sm`

**Direction (LTR / RTL).** The disc sits at inline-end and the slide is multiplied by `--hl-dir`; the arrow mirrors.

**Accessibility.** A real `<button>` or `<a>`; the arrow is decorative.

**Don't.** One per view. Never two CtaButtons side by side.

**React API.** `CtaButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
