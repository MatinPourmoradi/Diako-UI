Diako UI is a design system for dashboard panels (admin, customer, back-office) that must work in English (LTR) and Persian (RTL) from one codebase. Its look: soft borderless tiles packed in a bento on a cool-grey ground, round discs and rings for actions, ink-black pills for selection, one violet for data and focus, one lime for good news, and small, fast micro-interactions on everything the user touches.

The package: `DESIGN.md` (this file: the rules), `IMPLEMENTATION.md` (how to build it: React 19, Vite, Base UI, Tailwind v4), `MOTION.md` (the motion contract and performance budget), `tokens.json` (every value; the only source), `tokens.css` (Tailwind v4 theme) and `tokens.vars.css` (plain CSS variables), `components.css` (reference styles and reference animations to port), `index.d.ts` (React contracts), `naming-map.md` (token → Tailwind utility names), and `components/<Name>/` (each component's `README.md` and a standalone `preview.html`). `DIAKO-UI.md` is all of the above in one file. In the design-system page itself, `components.css` and `index.d.ts` are served as `components/bundle.css` and `components/index.d.ts`.

## Principles

- **Tokens only.** No raw hex, px radius, shadow or duration in component code. Components read role and component tokens (`radius-control`, `button-primary-bg`, `field-border`, `selected-bg`) wherever one exists, and semantic tokens (`text-muted`, `border-subtle`, `brand`) only where none does. Primitives (`neutral-*`, `violet-*`, …) are never used directly.
- **Four tiers.** primitive (`neutral-*`, `violet-*`, `lime-*`, `red-*`, `amber-*`, `blue-*`) → semantic (`bg-surface`, `text-muted`, `brand`) → role (`radius-control`, `pad-card`, `shadow-popover`) → component (`button-primary-bg`, `field-border`, `selected-bg`, `sidebar-*`, `chart-*`). Components read role and component tokens through private `--_*` variables; variants only re-point those. To re-skin a panel, change tokens, never component code (see Customizing).
- **Soft shapes, few lines.** Controls are pills (`radius-control`, `radius-field`), containers have large soft corners (`radius-card`, `radius-tile`, `radius-overlay`), and separation comes from the `gap-bento` gap between surfaces or a 1px `border-subtle` line, not from boxes. Shadows are for things that float.
- **Concentric corners.** Where one rounded shape sits in the corner of another, `outer radius = inner radius + the gap between them`; otherwise the band between the two curves gets thicker or thinner in the corner. A box in a Tile (28px round, 20px padding) is 8px round; a SegmentedControl is 4px rounder than its items. Surfaces do this for their content: `nests` with `--corner` and `--inset` in `globals.css` sets the `radius-card` and `rounded-box` that boxes inside read. Never give a nested box a radius by eye. Content further in than the corner reaches keeps at least `radius-sm`; pills and circles that stand free of the corner stay round.
- **Direction is layout, not a theme.** Write logical CSS once; `dir` on `<html>` does the rest.

## Signature

These are what make a Diako panel look like Diako. Use them on every dashboard; the standard components fill in around them.

- **Bento, not a card grid.** Lay dashboards out with `BentoGrid` and `Tile`: borderless tiles with `radius-tile` (28px) on `bg-canvas`, `gap-bento` (12px) apart, in at least three different sizes. One `--ink` tile and at most one colour tile (`--brand` or `--accent`) per view. `Card` is for boxed content inside pages, forms and dialogs.
- **Circles break the grid.** Put one round object in the bento: an `OrbitGauge`, a `RingStack`, or a `RingButton` in a transparent tile. Standalone actions are `RingButton`s (hairline `ring-border`); the day is a `DateDisc`.
- **The figure signature.** Numbers are set with `.hl-figure`: digits in `text-primary`, the unit or symbol in `unit-accent` (`gauge-arc` on ink tiles). Tint only the unit, never the digits.
- **One forward action.** The main next step of a view is a `CtaButton` (pill + arrow disc). Everything else is a normal Button.
- **Data as objects.** Prefer `DotMatrix` for small counts, `WaveBars` for rhythm, `OrbitGauge` for one ratio, `RingStack` for three, `MilestoneTrack` for a few dates. Use the standard charts when exact reading matters.
- **Sliding selection.** Selection indicators move, they do not jump: `SlideToggle`, the Sidebar pill, the `FloatingRail` disc, the Tabs underline.
- **Motion is feedback.** Every press, hover and state change answers within 140ms using `transform` and `opacity` only; entrances play once. The full contract and the performance budget are in `MOTION.md`.
- **Page recipes.** The home dashboard reads `HeroBand` → `BentoGrid` → Tabs → Table. Every other page reads `PageHeader` → content Tiles (or a BentoGrid of StatTiles) → Tabs → Table.

## Customizing for another panel

Make a new theme by overriding tokens only; start from the role and component tiers and go down a tier only when needed.

- **Tiles.** `radius-tile`, `radius-tile-inner`, `gap-bento`, `pad-tile`, `tile-row`, `tile-bg`, `tile-quiet-bg`, `tile-ink-bg`, `unit-accent`, `gauge-arc`, `ring-border`.
- **Motion feel.** `duration-*`, `stagger-step`, `ease-expo`, `ease-spring`, `travel-*`, `scale-*`: shorten durations and set `travel-lg` to 8px for a calmer panel.
- **Shape.** `radius-control` and `radius-field` (9999px pills by default; 8px gives a squared panel), `radius-card`, `radius-popover`, `radius-overlay`, `radius-badge`, `radius-avatar`, `radius-check`, `radius-item`.
- **Selection colour.** `selected-bg`, `selected-bg-hover`, `selected-text` drive every selected control (segmented item, pill tab, current page, pressed chip, checkbox, radio, switch, active step, calendar day). `sidebar-item-active` and `sidebar-item-active-text` drive the nav pill. Point them at `brand` / `on-brand` for a violet-selection panel.
- **Primary action.** `button-primary-bg`, `button-primary-bg-hover`, `button-primary-text`; the same pattern for `button-brand-*`, `button-secondary-*`, `button-danger-*`.
- **Brand hue and focus.** Replace the `violet-*` primitives (and `focus-ring` follows). `shadow-focus` is composed from `focus-ring`, `focus-gap`, `focus-width` and `focus-offset`, so re-pointing any of them changes every focus ring. Replace `lime-*` to change the positive accent; `delta-up-*` and `delta-down-*` set the KPI delta badges.
- **Fields.** `field-bg`, `field-border`, `field-border-hover`, `field-border-focus`, `field-border-invalid`, `field-placeholder`.
- **Surfaces.** `card-bg`, `card-border`, `shadow-card` (set a shadow for a floating-card look), `menu-bg`, `overlay-surface`, `topbar-bg`, `sidebar-bg` (point at `bg-inverse` with `sidebar-text` at `text-inverse` for a dark rail).
- **Density.** `control-sm|md|lg`, `row-height`, `pad-control-x`, `pad-field-x`, `pad-cell-x`, `pad-card`, `pad-page-x`, `gap-grid`, `gap-section`.
- **Data.** `chart-1…5`, `chart-seq-1…5`, `chart-positive`, `chart-negative`, `table-row-selected`, `progress-fill`.
- After any colour change re-check: text 4.5:1, control borders and focus ring 3:1, in both themes.

## Color

- Grounds, back to front: `page-bg` (= `bg-canvas`: behind everything; the Sidebar sits directly on it) → `tile-quiet-bg` (= `bg-surface`: Topbar, PageHeader, quiet tiles, HeroBand) → `tile-bg` / `card-bg` / `field-bg` / `menu-bg` / `overlay-surface` (= `bg-raised`: tiles, cards, inputs, menus, dialogs). `bg-sunken` is a well inside a surface (soft fields, tracks, neutral badges), never directly on `page-bg`; `bg-hover` is the hover fill.
- **Ink is the action and selection colour.** The primary Button (`button-primary-*`), the active nav pill (`sidebar-item-active*`), every selected control (`selected-*`), tooltips and toasts all resolve to `bg-inverse` + `text-inverse`. One primary action per region.
- **Violet is the data and focus colour.** `brand` for the focused chart series, progress, the down-delta badge, the unread dot and the single promotional (`brand`) Button; `brand-text` for links; `brand-subtle` for selected rows and highlighted ranges; `focus-ring` for keyboard focus. Do not use violet for selection in navigation.
- **Lime is good news.** `accent` + `on-accent` for up-delta badges and success fills. Lime is always a fill carrying dark text: never lime text or a lime line on a light ground (use `accent-text` / `chart-5`).
- Status: `success` (lime, light) and `danger` (red, dark) differ in lightness, not only hue; every status also carries a word, sign or icon. Use solid fills (`danger` + `on-danger`) for badges and buttons, tints (`danger-subtle` + `danger-text`) for alerts and soft badges. The same pattern holds for `warning` and `info`.
- Text: `text-primary` for content, `text-secondary` for supporting copy, `text-muted` for captions, placeholders and table headers (not on `bg-hover`), `text-disabled` only for disabled labels.
- Borders: `border-subtle` for dividers, `border-default` for quiet outlines, `border-strong` wherever the border is the only thing that shows a control (inputs, checkboxes, switch-off).
- Charts: one series in `chart-1`; comparison series in `chart-line-muted`; out-of-range bars in `chart-bar-muted`. Categorical order is `chart-1` … `chart-5`, never more than five.
- Themes: `data-theme="light"` (default) or `data-theme="dark"` on `<html>`. Never branch on theme in component code; every semantic token already holds both values.

## Typography

- Latin text and numerals are Urbanist; Persian is Vazirmatn. `font-sans` (`Urbanist, Vazirmatn, …`) is the default stack; under `dir="rtl"` / `lang="fa"` switch to `font-fa` (`Vazirmatn, Urbanist, …`) so Persian and its digits come from one face. `font-mono` is for IDs, hostnames and shortcuts, always `dir="ltr"`.
- Weights are light on purpose: display and headings at 500, card titles and emphasis at 600, body at 400. Nothing above 600 except Persian headings (`fa-h1` 600).
- One `display-xl` figure per dashboard; KPI values use `stat`; page title `h1`; card title `h4` or `h3`; default text `body`; table headers `table-header` in `table-header-text`; labels and buttons `label`.
- Numbers use `font-variant-numeric: tabular-nums` in tables, stats and charts; in right-to-left text the digits keep their natural widths (fixed-width Persian digits stand too far apart).
- **Persian rules:** tracking is always `0` (negative tracking breaks joined letters), line-height is taller (`fa-body` 24px for 14px), no uppercase, no italics. Use `fa-h1` / `fa-body` / `fa-label` metrics. Format numbers with `Intl.NumberFormat("fa-IR")` and dates with the Persian calendar.
- Copy: sentence case everywhere ("Audit log overview", "New request"). Buttons are verb-first, one or two words. No exclamation marks, no emoji. Address the user as "you" / «شما»; Persian copy is plain and formal-neutral («ذخیره تغییرات», «انصراف»). Empty states say what will appear and how to add it.

## Spacing and layout

- 4px base. Components use the spacing roles: `gap-inline` (icon to label, sibling buttons), `pad-field-x`, `pad-control-x`, `pad-cell-x`, `pad-card`, `pad-tile`, `pad-overlay`, `pad-menu`, `gap-stack` (blocks inside a card or form), `gap-bento` (between tiles and shell surfaces), `gap-grid` (12-column Grid), `gap-section`, `pad-page-x` / `pad-page-y`. Use the raw `space-*` scale only for one-off layout inside a component.
- AppShell: everything floats on `page-bg`. The Sidebar (`sidebar-width` 264px; rail `sidebar-width-collapsed` 72px) sits directly on the ground with no divider; the Topbar and PageHeader are quiet tiles (`tile-quiet-bg`, `radius-tile`); content blocks are Tiles or a BentoGrid, all `gap-bento` apart. Tables live in a `.hl-table-card` tile. The sidebar is on the left in LTR and on the right in RTL with no extra code; `sidebarSide="end"` puts it on the opposite side when a product wants that.
- Breakpoints: at and above `bp-lg` the Sidebar is docked; below `bp-lg` it opens as a Drawer from inline-start; below `bp-md` grids are one column and `pad-page-x` drops to `space-5`; below `bp-sm` a BottomNav carries the top-level destinations and Drawer and Modal go full width.
- Control heights are `control-sm` 32, `control-md` 40, `control-lg` 48; table rows `row-height` 56 (compact 44, relaxed 64).

## Shape, borders, elevation

Every corner comes from a role token, so a panel theme can square or soften the whole system in one place.

| Role | Default | Used by |
|---|---|---|
| `radius-control` | pill | Button, CtaButton, IconButton, NavItem, TopNav link, pill Tabs, SegmentedControl, SlideToggle, Chip, Pagination item, ButtonGroup ends |
| `radius-field` | pill | Input, Select, Combobox, NumberInput, search, CopyButton |
| `radius-field-area` | 16px | Textarea, TagInput, OTP cells, FileUpload dropzone |
| `radius-check` | 6px | Checkbox box, Kbd, inline code, the focus outline of Link and rating stars |
| `radius-badge` | pill | Badge, status disc, count |
| `radius-avatar` | pill | Avatar |
| `radius-item` | 10px | Menu item, tree row, table and list row hover band |
| `radius-tooltip` | 10px | Tooltip |
| `radius-popover` | 16px | DropdownMenu, Select list, Popover, HoverCard, Coachmark, NotificationPanel, DatePicker, chart tooltip, Alert, inset Banner, KanbanCard |
| `radius-card` | 24px | Card, ChoiceCard, CodeBlock, card List, card Accordion, Comment composer, file row, Sidebar user footer, Kanban column |
| `radius-tile` | 28px | Tile, BentoGrid tiles, Topbar, PageHeader, HeroBand, table card |
| `radius-tile-inner` | 20px | the inner corners of a SplitTile |
| `radius-overlay` | 28px | Modal, ConfirmDialog, Drawer (all corners; it floats `gap-bento` from the edge), BottomSheet top corners, CommandPalette, AuthCard, inset shell panel |
| `radius-full` | pill | things that are always round in every panel: discs, rings, dots, switch and progress tracks, Toast |

- Borders are `border-hairline` (1px). `border-thick` (2px) only for the active tab underline, the focused chart line and step connectors. `border-dashed` (1.5px) for dropzones and add-tiles.
- Elevation roles: resting tiles and cards have no shadow (`shadow-card` = none); `shadow-card-hover` on a hovered interactive card; `shadow-popover` for every floating panel, the chart tooltip and the Toast; `shadow-overlay` for Modal, Drawer, BottomSheet and CommandPalette; `shadow-thumb` for slider thumbs; `shadow-brand` at most once per view under a violet marker or brand button. The semantic `shadow-xs…xl` scale exists for the rare case no role fits (the Switch thumb uses `shadow-xs`, the elevated Card `shadow-md`).
- Never a coloured side stripe on cards or alerts, no gradients, no glass blur.

## States

Every interactive component defines: rest, hover, pressed, focus-visible, disabled, and where relevant selected, loading, invalid, read-only.

- Hover changes the fill (`bg-hover`, `button-*-hover`, `selected-bg-hover`) or nudges an inner icon by `travel-xs`; it never changes the element's size. Two documented exceptions, both small free-standing round targets: the ScaleRating disc and the Slider thumb scale to `scale-hover`. Interactive Tiles and Cards may lift (`translateY`), which moves but does not resize them.
- Pressed scales to `scale-press` over `duration-micro`.
- Focus-visible is always `shadow-focus`; never remove it, never restyle it per component.
- Disabled is `opacity-disabled` with no pointer events; text that must stay readable uses `text-disabled` instead of opacity.
- Selected is `selected-bg` + `selected-text` in navigation and controls (ink by default), `table-row-selected` for table rows.
- Invalid is a `field-border-invalid` border plus an error line with an icon; never colour alone.
- Loading keeps layout: spinner inside buttons, Skeleton for content.

## Motion

- Three classes: feedback (≤ 140ms, on hover and press), state (220–360ms, a control changing), entrance (600ms, once per view, staggered by `stagger-step`, or `stagger-dense` for dots and bars).
- Animate `transform` and `opacity` only. Exactly three layout animations are allowed, each once, on a user action: Accordion/Collapsible panel height, the fade-then-collapse of a dismissed Alert or Banner, and the Sidebar collapse.
- Loops run only while a loading or live state is active and stop the moment it ends: Spinner, typing dots, Skeleton shimmer, indeterminate ProgressRing, and StatusDot `--pulse` with `data-live`. Nothing loops while the panel is idle.
- CSS first: every feedback and state interaction ships as CSS. Overlays animate on Base UI's `data-starting-style` / `data-ending-style`. GSAP, lazily loaded, is used only for magnetic pull, count-up, the gliding selection indicator and page-enter orchestration.
- Horizontal motion multiplies by `--hl-dir` (1 in LTR, −1 in RTL).
- Hover motion sits behind `(hover: hover)`; under `prefers-reduced-motion: reduce` everything becomes an instant state change.
- No parallax, no scroll-driven effects. See `MOTION.md` for the rules and the per-component catalogue.

## Which one?

| Pair | Rule |
|---|---|
| Card vs Tile | Tile is the dashboard surface inside a BentoGrid; Card is boxed content inside pages, forms and dialogs. |
| StatCard vs StatTile | StatTile on bento dashboards (figure signature, tile ground); StatCard inside a Card or a normal page. |
| Grid vs BentoGrid | BentoGrid for dashboards with tiles of mixed sizes and rows; Grid for even page layouts (forms, card lists, settings). |
| IconButton vs RingButton | IconButton inside toolbars, table rows, inputs and headers; RingButton for a standalone action on a tile, the HeroBand or a canvas. |
| SegmentedControl vs SlideToggle | SlideToggle when switching the view should feel continuous (period, mode); SegmentedControl in dense toolbars and under charts where the thumb would be noise. |
| Gauge vs OrbitGauge vs ProgressRing | OrbitGauge for the one headline ratio of a dashboard; Gauge for a value against thresholds (warning, danger); ProgressRing for small completion inside cards and cells. |
| Tabs (pill) vs TopNav | TopNav is the panel's main navigation and changes the route; pill Tabs switch sibling views inside one page. |

## Direction (LTR and RTL)

- Use logical properties only: `margin-inline-start`, `padding-inline`, `inset-inline-end`, `border-start-start-radius`, `text-align: start`. `left` / `right` are banned in component code.
- Mirror with `.hl-icon--flip`: chevrons, arrows, back/forward, the sidebar-panel icon, breadcrumb separators. Do not mirror: search, check, clock, media controls, logos, charts.
- Keep LTR inside RTL (`dir="ltr"`): emails, URLs, code, hostnames, phone numbers, and the plot, axis and scrubber of time-series charts.
- Set `dir` and `lang` together on `<html>`; `lang="fa"` switches the font stack, digit shaping and calendar.

## Iconography

- No icon files ship with this system. Use Lucide (`lucide-react`) at stroke width 1.5 with round caps and joins: `icon-sm` 16 in small controls and badges, `icon-md` 20 by default, `icon-lg` 24 in empty states and alerts. The inline SVGs in the previews are simplified stand-ins drawn to that spec, not an icon set.
- Icons take `currentColor`. Icon-only buttons need `aria-label` and a Tooltip.
- No logo is defined: the brand slot shows the name in type next to a plain ring. Replace `.hl-sidebar__brand` content with the product's own mark.
- No emoji, no filled or duotone icons, no illustration inside controls.
