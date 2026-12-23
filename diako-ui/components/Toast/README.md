# Toast

A brief ink pill that confirms an action from the bottom inline-end corner and leaves on its own.

**When to use.** Confirming a completed action (saved, copied, exported), with at most one action such as Undo.

**Anatomy.** `.hl-toast-region` > `.hl-toast` > `.hl-status` (optional), `.hl-toast__body` (+ `<small>`), `.hl-toast__action`, dismiss

**Variants and sizes.** Plain · with status disc (success / danger) · with action.

**States.** Enter: rises `travel-md` and fades (`duration-base`, `ease-enter`) via `data-starting-style`. Exit: fades (`duration-fast`) via `data-ending-style`. Auto-dismiss after 5s; the timer must pause while the toast region is hovered or focused (verify Base UI's behaviour and add it if missing). Stack max 3.

**Tokens.** `toast-bg`, `toast-text`, `shadow-popover`, `radius-full`, `z-toast`, `space-6` (viewport inset), `travel-md`

**Direction (LTR / RTL).** The region is anchored with `inset-inline-end`, so it sits bottom-left in RTL.

**Accessibility.** `role="status"` + `aria-live="polite"`; errors that need action are Alerts, not toasts. Never the only place a message appears if it matters.

**Don't.** No toasts for validation errors. No more than one action.

**React API.** `ToastRegion`, `useToast` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
