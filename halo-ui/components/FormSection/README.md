# FormSection

A settings-page block: title and description in one column, fields in the other, closed by a hairline.

**When to use.** Long forms and settings pages. Stack several; end with one `.hl-form-actions` row.

**Anatomy.** `.hl-form-section` > text (`__title`, `__desc`) + `.hl-form-section__fields`; `.hl-form-actions`

**Variants and sizes.** Two columns (1fr / 2fr) on desktop, stacked below `bp-md`.

**States.** Dirty form: actions row becomes sticky at the bottom with "Unsaved changes".

**Tokens.** `space-8`, `border-subtle`, type `h4`, `body-sm`, `gap-inline`

**Direction (LTR / RTL).** Text column at inline-start; actions at inline-end with the confirming action last.

**Accessibility.** Each section is a `<fieldset>` or a region labelled by its title.

**Don't.** One Save per page, not per section, unless sections save independently.

**React API.** `FormSection`, `FormActions` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
