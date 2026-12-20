# AuthCard

The sign-in, sign-up and reset card shown alone on `bg-canvas`.

**When to use.** Every unauthenticated page: sign in, register, forgot password, OTP verification, invite acceptance.

**Anatomy.** `.hl-auth` > brand, `.hl-auth__head` (`__title`, `__desc`), `.hl-auth__form`, Divider, alternate provider Button, `.hl-auth__foot`

**Variants and sizes.** Sign in (shown), register (adds fields), reset (one field), verify (OTPInput). Large (`lg`) controls throughout.

**States.** Submit loading (Button `loading`), form error (Alert `danger` above the form), field errors (FormField).

**Tokens.** `auth-width`, `card-bg`, `card-border`, `radius-overlay`, `space-8`, `control-lg`, type `h2`

**Direction (LTR / RTL).** Email and password inputs stay `dir="ltr"`; everything else mirrors.

**Accessibility.** One `<h1>`, real `<form>` with `autocomplete` attributes, show-password is a labelled toggle button, errors announced with `role="alert"`.

**Don't.** No marketing copy or illustration inside the card. One primary action.

**React API.** `AuthCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
