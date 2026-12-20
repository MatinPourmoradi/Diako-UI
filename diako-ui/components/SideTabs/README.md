# SideTabs

A vertical list of in-page sections, used as the secondary navigation of settings and detail pages.

**When to use.** Settings pages with 4–12 sections beside the content. Fewer than four: use Tabs.

**Anatomy.** `nav.hl-sidetabs` > `.hl-sidetabs__item[aria-current]` (+ icon)

**Variants and sizes.** With or without icons. Sticky at `space-8` from the top.

**States.** rest, hover (`bg-hover`), current (`bg-sunken` + 600 weight), focus. Quieter than the Sidebar's ink pill on purpose.

**Tokens.** `bg-sunken`, `bg-hover`, `text-secondary`, `radius-control`, `menu-item-height`

**Direction (LTR / RTL).** Sits at inline-start of the content column.

**Accessibility.** `<nav aria-label="Settings">`, `aria-current="page"`.

**Don't.** Never use the ink pill here: one ink pill per screen belongs to the main navigation.

**React API.** `SideTabs` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
