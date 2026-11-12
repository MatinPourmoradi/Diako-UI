# DescriptionList

Label–value pairs for the details of one record.

**When to use.** Record detail pages and Drawers: a session, a device, an invoice.

**Anatomy.** `dl.hl-dl` > `dt` + `dd` pairs; `.hl-dl--stack` puts the label above the value

**Variants and sizes.** Two columns (default) · stacked (narrow Drawers) · values may hold Badges, CopyButtons, Links.

**States.** Static; a value may be InlineEdit.

**Tokens.** `table-border`, `text-muted`, `text-primary`, `space-3`, type `body`

**Direction (LTR / RTL).** Labels at inline-start. Machine values stay `dir="ltr"`.

**Accessibility.** Real `<dl>`, one `<dt>` per `<dd>`.

**Don't.** Don't use for comparing several records (Table).

**React API.** `DescriptionList` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
