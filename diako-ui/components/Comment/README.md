# Comment

A discussion entry (author, time, text, actions) with replies, and the composer that adds one.

**When to use.** Notes on requests, tickets and records; approval discussions.

**Anatomy.** `.hl-comment` (`--reply` indents) > Avatar + body (`.hl-comment__head`, `__text`, `__actions`); `.hl-composer` > `textarea` + `.hl-composer__bar`

**Variants and sizes.** Thread with one reply level; composer with attach and send.

**States.** Composer: rest, focus-within (`shadow-focus`), sending (Button loading), error. Own comments show Edit/Delete.

**Tokens.** `field-bg`, `field-border`, `field-border-focus`, `radius-card`, `text-secondary`, `text-muted`

**Direction (LTR / RTL).** Replies indent with `margin-inline-start`. Send sits at inline-end.

**Accessibility.** Comments are `<article>`s in a list; the composer textarea has a label; ⌘/Ctrl+Enter sends.

**Don't.** One reply level only.

**React API.** `Comment`, `CommentComposer` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
