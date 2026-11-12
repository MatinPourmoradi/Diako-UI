# Input

Single-line text field in the pill shape, with optional icon, affix and keyboard hint; `--area` turns it into a Textarea.

**When to use.** Free text, numbers, search. Wrap in FormField for a label and messages.

**Anatomy.** `.hl-input` (the visual box) > optional `.hl-icon`, native `input` / `textarea`, `.hl-input__affix`, `.hl-input__kbd`

**Variants and sizes.** `outline` (default, `field-border`) · `.hl-input--soft` (borderless `field-bg-soft`, for search and toolbars). size `sm` 32 · `md` 40 · `lg` 48. `.hl-input--area` = textarea with `radius-field-area`.

**States.** rest → hover (`field-border-hover`) → focus-within (`field-border-focus` + `shadow-focus`) → filled → invalid (`aria-invalid`, `field-border-invalid`) → disabled (`field-bg-disabled`, `text-disabled`) → read-only (lock icon at inline-end).

**Tokens.** `field-bg`, `field-bg-soft`, `field-bg-disabled`, `field-border`, `field-border-hover`, `field-border-focus`, `field-border-invalid`, `field-text`, `field-placeholder`, `shadow-focus`, `control-*`, `radius-field`, `radius-field-area`, `pad-field-x`

**Direction (LTR / RTL).** Text aligns to `start`. Force `dir="ltr"` on the native input for emails, URLs, codes and phone numbers even in a Persian form, and keep `text-align: start` so it stays on the reading edge.

**Accessibility.** A visible label through FormField, or `aria-label` for search. Errors linked with `aria-describedby`. Placeholder is never the label.

**Don't.** Don't use `soft` inside forms: borderless fields are for search only. Don't put two icons on the same side.

**React API.** `Input`, `Textarea` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
