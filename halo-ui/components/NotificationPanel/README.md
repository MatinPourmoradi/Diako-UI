# NotificationPanel

The inbox that opens from the Topbar bell: tabs, unread items and a link to the full list.

**When to use.** Any panel with notifications.

**Anatomy.** `.hl-notifs` > `.hl-notifs__head`, Tabs, `.hl-notif` (`data-read`) > icon disc, text + `.hl-notif__time`, `.hl-notif__dot`; `.hl-notifs__foot`

**Variants and sizes.** In a Popover on desktop (380px), in a Drawer or page on mobile.

**States.** Item: unread (violet dot, `text-primary`), read (`text-secondary`), hover. Empty: EmptyState ("You're all caught up"). New item slides in from the top.

**Tokens.** `menu-bg`, `menu-border`, `menu-item-hover`, `brand`, `radius-popover`, `shadow-popover`, `text-muted`

**Direction (LTR / RTL).** Icon at inline-start, unread dot at inline-end. Relative times use locale digits.

**Accessibility.** The bell announces the unread count; items are links in a list; "Mark all read" is a button.

**Don't.** Keep each item to two lines; details live on the linked page.

**React API.** `NotificationPanel`, `NotificationItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
