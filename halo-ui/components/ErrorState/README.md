# ErrorState

A full-page message for 404, 403, 500 and offline, with a big code and a way out.

**When to use.** Route-level errors inside the shell (the Sidebar stays) or on a bare page.

**Anatomy.** `.hl-error` > `.hl-error__code`, `.hl-error__title`, `.hl-error__text`, `.hl-error__actions`

**Variants and sizes.** 404 not found · 403 no access (request-access action) · 500 (retry + status link) · offline.

**States.** Retry shows Button `loading`.

**Tokens.** type `display-xl`+, `h2` (Persian `fa-h2`), `brand`, `text-secondary`, `space-16`

**Direction (LTR / RTL).** Centred; the code is shown in Latin digits in both locales.

**Accessibility.** The title is the page `<h1>`; the code is decorative next to it.

**Don't.** No jokes, no blame, no stack traces. Say what happened and what to do.

**React API.** `ErrorState` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
