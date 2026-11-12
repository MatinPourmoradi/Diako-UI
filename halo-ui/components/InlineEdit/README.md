# InlineEdit

Text that turns into a field when clicked, with confirm and cancel.

**When to use.** Renaming a record in place: titles, labels, a single table cell.

**Anatomy.** `button.hl-inline-edit` (text + edit icon) ⇄ `.hl-inline-edit-form` (small Input + confirm + cancel IconButtons)

**Variants and sizes.** Text or number; any type style (inherits font).

**States.** read, hover (`bg-hover`, pencil appears), editing (focused Input), saving (Spinner in confirm), error (invalid Input + message).

**Tokens.** `bg-hover`, `radius-item`, Input tokens

**Direction (LTR / RTL).** Pencil and action buttons follow the text at inline-end.

**Accessibility.** The read state is a button labelled "Edit name"; Enter saves, Escape cancels and returns focus.

**Don't.** Don't use for multi-field edits (open a Drawer).

**React API.** `InlineEdit` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
