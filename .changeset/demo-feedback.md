---
"halokit": minor
---

AppShell: only the content column scrolls; a DataTable stacked on mobile no longer adds a second page scrollbar. Topbar: a scrim behind the sticky bar fades content scrolling under it (`scrim`, default true). GridItem: `mobileSpan` (6 | 12) for two columns on phones. StatCard and Figure: a changed value counts from the number on screen, slower and evenly. AppShell: the topbar shares the content's max width, so their edges line up when the sidebar is collapsed. Grid: items in a row are equally tall and a lone child fills its item, so cards never leave gaps; Card pins its footer to the bottom. Anchor: follows the nearest scrolling ancestor by default, so it works inside AppShell. Reveal animations (BentoGrid, charts): an element taller than the screen now reveals once it fills part of the viewport (on phones a bento grid stayed hidden). WaveBars: numbers other than 0–1 shares are scaled to the largest.
