# ConfirmDialog

A small centred dialog that asks for confirmation before a destructive or irreversible action.

**When to use.** Delete, revoke, discard unsaved changes, bulk actions.

**Anatomy.** `.hl-modal.hl-modal--sm[role=alertdialog]` > `.hl-confirm` > `.hl-confirm__icon` (`--warning|brand`), title, description, `.hl-confirm__actions` (two equal Buttons)

**Variants and sizes.** Danger (default icon tone) · warning · neutral/brand. High-risk: type the name to enable the confirm button.

**States.** Confirm shows `loading` while the action runs; the dialog cannot be dismissed meanwhile.

**Tokens.** Modal tokens (`overlay-surface`, `radius-overlay`, `shadow-overlay`) + `danger-subtle`, `danger-text`, `warning-subtle`, `brand-subtle`

**Direction (LTR / RTL).** Cancel first, confirm last in reading order.

**Accessibility.** Base UI AlertDialog: `role="alertdialog"`; initial focus on Cancel; the title names the object and count; the button repeats the verb ("Delete", not "OK").

**Don't.** Don't confirm reversible actions: do them and offer Undo in a Toast.

**React API.** `ConfirmDialog` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
