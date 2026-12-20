# HeroBand

The opening band of a dashboard: today's date in a disc, the one thing to do next, and a large command prompt set in display type.

**When to use.** Top of the home dashboard only, above the BentoGrid. Other pages use PageHeader.

**Anatomy.** `.hl-hero` > `.hl-hero__start` (DateDisc, vertical Divider, CtaButton, RingButton) + `label.hl-hero__ask` (`.hl-hero__lines` > `.hl-hero__title` + `input.hl-hero__prompt`, shortcut Kbd)

**Variants and sizes.** With or without the prompt; the prompt is a real input that opens the CommandPalette on focus or ⌘K.

**States.** The greeting types in once per session (24ms per character) and the band rises `travel-lg` before the tiles; the prompt then uses the native caret in `brand` (`caret-color`), with no animated caret. The CTA disc slides on hover.

**Tokens.** `radius-tile`, `bg-surface`, type `display-md` (Persian `fa-h1` scale), `text-muted` placeholder, `brand` caret, `pad-page-x`

**Direction (LTR / RTL).** Date and CTA at inline-start, prompt at inline-end; Persian date uses the Jalali calendar.

**Accessibility.** The greeting is the page `<h1>`; the prompt has a label; the typing effect is skipped under reduced motion and never delays focus.

**Don't.** One CTA only. No decorative emoji or illustration. Don't repeat the page title elsewhere.

**React API.** `HeroBand` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
