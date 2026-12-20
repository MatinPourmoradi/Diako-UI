# v3.2 — open points and decisions for review

Each item was resolved with the recommendation shown, so the package is consistent as shipped. Change any of them and the listed files need the matching edit.

| # | Item | What I chose | Alternative | Recommendation |
|---|---|---|---|---|
| 1 | Toast shape | Pill (`radius-full`) everywhere | `radius-card` | Keep pill: it matches the signature disc/pill language and separates toasts from cards. |
| 2 | Card default variant | `outline` | `flat` | Keep `outline`; dashboards use Tile anyway, and flat is reserved for cards nested in Tiles. |
| 3 | Sidebar → Drawer breakpoint | Below `bp-lg` (BottomNav below `bp-sm`) | Below `bp-sm` only | Keep `bp-lg`: a docked 264px sidebar on tablets squeezes the bento grid. |
| 4 | Sidebar collapse animates `inline-size` | Documented exception (one of three layout animations) | Transform-only overlay rail | Keep the exception: it runs once on a click, and a transform version would overlap content or need a second layout pass. |
| 5 | Utility naming style | `bg-surface`, `text-primary`, `border-subtle`, `border-field-line`, `text-on-selected` (see `naming-map.md`) | Prefixed (`bg-diako-surface`) | Keep; tell me if you want a prefix to avoid clashing with an existing Tailwind setup. |
| 6 | Visual change from role tokens | Popovers, menus, alerts and coachmarks went from 24px to 16px (`radius-popover`) | Raise `radius-popover` to 24px | Keep 16px: overlays read as lighter than Tiles. This is the only visible change in v3.2. |
| 7 | Toast pause on hover/focus | Stated as a requirement to verify in Base UI and add if missing | — | Needs a check during implementation; I could not confirm Base UI's behaviour from its docs. |
| 8 | Persian calendar | `react-day-picker` v9 with `react-day-picker/persian` | v10 with `@daypicker/persian` | Pin v9 now; move to v10 when it is stable. |
| 9 | Charts | Hand-written SVG + `d3-scale` / `d3-shape` | Recharts / visx | Keep: the signature charts (WaveBars, DotMatrix, OrbitGauge) are custom anyway, and the motion contract is easier to honour. |
| 10 | TypeScript `erasableSyntaxOnly` | Required in tsconfig | Rule in a lint config only | Needs TypeScript 5.8+; if you are on an older version, use the lint rule. |
| 11 | `data-state` → `data-status` (Stepper, FileUpload) | Renamed | Keep `data-state` | Keep rename so Diako hooks never look like library attributes. |
| 12 | Previews vs Base UI | `preview.html` files show static open states with Diako classes, not live Base UI attributes | Rebuild previews with Base UI | Fine for reference; the real components take their state from Base UI as IMPLEMENTATION.md describes. |
| 13 | `components.css` vs design-system page | The page serves the same CSS as `components/bundle.css` with a generated focus block prepended | — | No action: the handoff uses `components.css` + `tokens.vars.css`. |
| 14 | Elevated Card shadow | Uses `shadow-md` (semantic), there is no `shadow-card-elevated` role | Add a role token | Add a role token only if panels need to theme it separately. |
