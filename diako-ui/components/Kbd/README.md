# Kbd

A small key cap for keyboard shortcuts.

**When to use.** Shortcut hints in menus, tooltips, the CommandPalette and docs.

**Anatomy.** `kbd.hl-kbd`; `.hl-kbd-combo` groups keys of one chord

**Variants and sizes.** Single key · chord.

**States.** Static.

**Tokens.** `kbd-bg`, `kbd-text`, `border-default`, `radius-check`, type `kbd`, `font-mono`

**Direction (LTR / RTL).** Always LTR, even inside Persian text (`unicode-bidi: isolate`).

**Accessibility.** Use `<kbd>`; spell out symbol keys for screen readers in visually hidden text ("Command K"); `aria-label` is not allowed on `<kbd>`.

**Don't.** Show the platform's real modifier (⌘ on macOS, Ctrl elsewhere).

**React API.** `Kbd` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
