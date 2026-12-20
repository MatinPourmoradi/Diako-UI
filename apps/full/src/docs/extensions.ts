import type { CatalogEntry } from "./types.ts";

/**
 * Components that are not in the diako-ui spec but follow its rules. Written in the spec's README format,
 * so their pages look and read like every other component page.
 */
export const extensions: CatalogEntry[] = [
  {
    name: "Anchor",
    slug: "anchor",
    group: "Navigation",
    extension: true,
    summary:
      "An on-page table of contents that follows the reader: the current section is marked by an ink indicator that glides along a hairline rail.",
    sections: {
      "When to use":
        "Long pages with three or more sections: docs, settings overviews, reports, policies. It jumps within one page; it never changes the route.",
      Anatomy:
        '`nav` > title (`overline`), rail (`border-subtle`), sliding indicator (`selected-bg`), `ul` > `a[href="#id"]` with `aria-current="location"` on the current item.',
      "Variants and sizes":
        "Two levels (`level` 1 or 2; level 2 indents). Follows the window by default, or a scrolling `container`.",
      States:
        "Item: rest (`text-muted`), hover (`text-primary`), current (`text-primary`, 600 weight, indicator), focus-visible (`shadow-focus`). The indicator glides with `duration-slow` + `ease-expo`, animating `translate` only; under reduced motion it jumps.",
      Tokens:
        "`selected-bg`, `border-subtle`, `border-thick`, `text-muted`, `text-primary`, `radius-check`, `duration-slow`, `ease-expo`, type `body-sm`, `overline`",
      "Direction (LTR / RTL)":
        "Rail, indicator and indent sit at inline-start, so they move to the right in RTL with no extra code. Nothing mirrors.",
      Accessibility:
        'A `<nav>` labelled by its title, containing real links. The current item carries `aria-current="location"`. Activating a link scrolls to the target, updates the URL hash and moves focus to the target, which needs `tabindex="-1"`.',
      "Don't":
        "Don't use for fewer than three sections. Don't use for page navigation (Sidebar) or for switching views (Tabs). Keep labels to the section titles.",
    },
    api: ["Anchor", "AnchorItem"],
    related: [
      {
        name: "SideTabs",
        slug: "side-tabs",
        rule: "SideTabs moves between settings pages; Anchor jumps between sections of one long page.",
      },
      {
        name: "Tabs",
        slug: "tabs",
        rule: "Tabs swap the visible view; Anchor keeps everything on the page.",
      },
    ],
  },
];
