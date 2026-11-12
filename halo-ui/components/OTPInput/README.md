# OTPInput

Six single-character cells for a one-time code.

**When to use.** Two-factor and email/SMS verification.

**Anatomy.** `.hl-otp[role=group]` > 6 × `input` (+ `.hl-otp__sep` after the third)

**Variants and sizes.** 4 or 6 cells; with or without separator.

**States.** Cell: empty, focused (`shadow-focus`), filled, invalid (whole group, with an error line). Auto-advance on input, Backspace moves back, paste fills all.

**Tokens.** `otp-cell`, `radius-field-area`, `field-border`, `field-border-focus`, `field-border-invalid`

**Direction (LTR / RTL).** Digits are entered left-to-right in every locale: the group is `direction: ltr`.

**Accessibility.** Base UI OTP Field: a group label, each cell labelled "Digit n", `autocomplete="one-time-code"`, paste fills all cells.

**Don't.** Don't auto-submit without a visible confirmation state.

**React API.** `OTPInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
