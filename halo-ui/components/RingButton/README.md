# RingButton

A circular icon button drawn as a hairline ring, the round counterpart of IconButton.

**When to use.** Floating and standalone actions on tiles and in the HeroBand: add, open, notifications, voice. Inside toolbars and table rows keep IconButton.

**Anatomy.** `button.hl-ring-btn` (`--solid|ink`, `--sm|lg`, `data-mi="turn|tilt|ring"`) > icon (+ `.hl-btn__dot`)

**Variants and sizes.** Ring (default) · solid (white disc on canvas) · ink · sizes 36 / 48 / 64.

**States.** Hover: ring darkens and the icon performs its micro-interaction: `turn` (plus rotates 90°), `tilt` (arrow moves `travel-xs` along its direction), `ring` (bell swings once). Press: `scale-press`. Focus: `shadow-focus`.

**Tokens.** `disc-lg`, `disc-md`, `ring-border`, `tile-bg`, `bg-inverse`, `duration-base`, `ease-expo`

**Direction (LTR / RTL).** `tilt` multiplies its x-offset by `--hl-dir`, so the arrow leans toward inline-end in both directions.

**Accessibility.** `aria-label` required; 48px default meets touch size; the ring is decorative, the icon is 3:1.

**Don't.** Pick the micro-interaction by icon meaning, never at random. One per button.

**React API.** `RingButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
