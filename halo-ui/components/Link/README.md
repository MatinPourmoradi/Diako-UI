# Link

Text navigation in violet, underlined on hover; the inline form is always underlined.

**When to use.** Navigation inside copy, "View all", external references. Commands are Buttons, not Links.

**Anatomy.** `a.hl-link` (+ trailing icon) · `.hl-link--inline` · `.hl-link--quiet`

**Variants and sizes.** Standalone (500 weight, underline on hover) · inline (inherits weight, underlined) · quiet (`text-secondary`) · external (trailing icon).

**States.** rest (`link`), hover (`link-hover` + underline), focus (`shadow-focus`), disabled.

**Tokens.** `link`, `link-hover`, `text-secondary`, `radius-check` (focus outline shape)

**Direction (LTR / RTL).** Trailing arrows take `.hl-icon--flip`; the external icon does not mirror.

**Accessibility.** Real `<a href>`; external links announce "opens in a new tab".

**Don't.** Don't rely on colour alone inside paragraphs: inline links stay underlined.

**React API.** `Link` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
