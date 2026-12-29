# Diako UI — design system handoff (v3.2)

All of the package in one file. Each part below is the matching file, unchanged: Part 1 `DESIGN.md`, Part 2 `IMPLEMENTATION.md`, Part 3 `MOTION.md`, Part 4 the token tables (generated from `tokens.json`) and `naming-map.md`, Part 5 every `components/<Name>/README.md`, Part 6 `index.d.ts`, Part 7 `components.css`, Part 8 `CHANGELOG.md`. The separate files are the source; this file is generated from them.

**Task for the coding agent:** build Diako UI as a React 19 + TypeScript + Vite library on Base UI and Tailwind v4, following Part 2 in its build order. Use role and component tokens so panel themes can override them. Implement motion exactly as Part 3 says. Match every `preview.html` in light and dark, LTR and RTL.

---

# Part 1 — DESIGN.md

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

---

# Part 2 — IMPLEMENTATION.md

# Implementation guide

Build Diako UI as a React 19 component library styled with Tailwind CSS v4, on Base UI primitives. Treat `tokens.json` as the only source of values, `components.css` as the visual and motion reference to port, each `components/<Name>/README.md` as the behaviour spec, `index.d.ts` as the public API, and `MOTION.md` as the motion contract.

## Stack

- **React 19 + TypeScript (strict) + Vite.** No framework and no router assumptions: the library ships components, hooks and CSS; the app chooses its router.
- **Two builds from one source.** Author in `.tsx`; publish an ESM JavaScript build and `.d.ts` types generated from it. Use only constructs that erase to plain JavaScript: string-literal unions instead of `enum`, ES modules instead of `namespace`, no parameter properties, no `declare`d runtime values. `tsconfig`: `"verbatimModuleSyntax": true`, `"isolatedModules": true`, `"erasableSyntaxOnly": true` (TS 5.8+) so the compiler rejects anything that would not strip cleanly.
- **Refs are props.** React 19 passes `ref` like any other prop: write `function Button({ ref, className, ...props }: ButtonProps & { ref?: React.Ref<HTMLButtonElement> })`. No `forwardRef`. Ref objects are typed `React.RefObject<HTMLElement | null>`.
- **Tailwind CSS v4**, CSS-first: `tokens.css` (generated) holds the theme. `class-variance-authority` + `tailwind-merge` (`cn`) for variants.
- **Base UI (`@base-ui/react`)** for every component with behaviour: focus management, keyboard support, ARIA and open/close lifecycles come from the primitive; appearance comes from Diako tokens. Never re-implement what Base UI provides.
- **Icons:** `lucide-react` at `strokeWidth={1.5}`.
- **Fonts:** Urbanist and Vazirmatn, either self-hosted with `@fontsource-variable/urbanist` and `@fontsource-variable/vazirmatn` (imported once in the app entry; preferred, no third-party request) or the Google Fonts CSS link used by the previews. `--font-sans` and `--font-fa` already name both families.
- **Motion:** CSS transitions for everything; GSAP (`gsap`, `@gsap/react`) imported lazily inside four hooks only (see Motion).

## Base UI mapping

| Diako component | Base UI part(s) |
|---|---|
| Modal | `Dialog` |
| ConfirmDialog | `AlertDialog` |
| Drawer, BottomSheet, Sidebar below `bp-lg` | `Drawer` (`swipeDirection` from side and direction; `snapPoints` for the BottomSheet's half and full heights) |
| Popover, NotificationPanel (desktop), DatePicker / DateRangePicker popup | `Popover` |
| HoverCard | `PreviewCard` |
| DropdownMenu, SplitButton menu, row actions | `Menu` (`ContextMenu` for right-click) |
| Select | `Select` |
| Combobox, TagInput | `Combobox` |
| CommandPalette | `Dialog` + `Autocomplete` (inline list) |
| Tabs (both variants) | `Tabs` with `Tabs.Indicator` |
| Tooltip | `Tooltip` |
| Switch | `Switch` |
| Checkbox | `Checkbox` (`CheckboxGroup` for groups) |
| Radio, ChoiceCard, ScaleRating | `RadioGroup` + `Radio` |
| Slider | `Slider` |
| NumberInput | `NumberField` |
| OTPInput | `OTPField` (`OTPField.Root`, `OTPField.Input`, `OTPField.Separator`) |
| Accordion | `Accordion` (`Collapsible` for a single section) |
| Toast, `useToast`, `ToastRegion` | `Toast` (`Toast.Provider`, `Toast.Viewport`, `Toast.Root`; `useToast` wraps `Toast.useToastManager()`, whose `add` / `update` / `close` / `promise` map to Diako's `show` / `update` / `close` / `promise`). Auto-dismiss is 5000ms; make sure the timer pauses while the region is hovered or focused. |
| SegmentedControl, SlideToggle, ButtonGroup toggles, FloatingRail selection | `ToggleGroup` + `Toggle` |
| FloatingRail, Topbar action groups | `Toolbar` |
| Progress, ProgressRing | `Progress`; Gauge and OrbitGauge use `Meter` |
| FormField, FormSection | `Field`, `Fieldset`, `Form` |
| Avatar | `Avatar` |
| Divider | `Separator` |
| TopNav (with dropdowns) | `NavigationMenu` |
| Direction | `DirectionProvider` (from Base UI's utilities) |

Wrap the app once: `<DirectionProvider direction={dir}>`. Base UI parts expose state as data attributes; style those, not Radix-style `data-state`, which Base UI does not set:

| State | Attribute(s) |
|---|---|
| Popup enter / exit | `data-starting-style` (first frame), `data-ending-style` (closing), `data-open`, `data-closed` |
| Trigger whose popup is open | `data-popup-open` |
| Checked / unchecked (Checkbox, Switch, Radio) | `data-checked`, `data-unchecked` |
| Pressed toggle | `data-pressed` |
| Highlighted item (Menu, Select, Combobox) | `data-highlighted` |
| Disabled, invalid, orientation, side | `data-disabled`, `data-invalid`, `data-orientation`, `data-side`, `data-align` |
| Popup origin | `--transform-origin` (CSS variable) |

The reference `components.css` uses ARIA attributes (`aria-pressed`, `aria-checked`, `aria-selected`, `aria-current`) and Diako's own `data-*` hooks so the previews work without JavaScript. When porting, keep ARIA selectors where Base UI sets the same ARIA, and switch to the Base UI attribute where it does not. Check each part's data-attribute table in `node_modules/@base-ui/react/docs/react/components/<name>.md`; it is authoritative.

Diako's own attributes (not Base UI's): `data-status` (Stepper step, file row), `data-live` (StatusDot pulse), `data-loading` (Button), `data-collapsed` (Sidebar), `data-dismissing` (Alert/Banner collapse), `data-reveal` (entrance), `data-mi` (RingButton micro-interaction), `data-side` on Drawer.

## Other dependencies

| Need | Package | Why |
|---|---|---|
| Calendar (DatePicker, DateRangePicker), Gregorian and Persian | `react-day-picker` v9: `react-day-picker` and `react-day-picker/persian` | v9 ships the Persian (Jalali) calendar itself, with the Saturday week start and Persian numerals, so no separate Jalali date library is installed. Style it with Diako's `.hl-calendar` / `.hl-day` classes through its `classNames` prop. v10 moves the Persian calendar to `@daypicker/persian`: pin v9 until you migrate. |
| Data tables | `@tanstack/react-table` | Sorting, selection, pagination, column sizing. Base UI has no table. |
| Kanban drag and drop | `@dnd-kit/core` + `@dnd-kit/sortable` | Base UI has no drag and drop. Keyboard dragging is required (see KanbanBoard). |
| Number and date formatting | `Intl` (built in) | `fa-IR` numerals, Persian calendar via `Intl.DateTimeFormat("fa-IR-u-ca-persian")`. |
| Charts | Hand-written SVG for Sparkline, WaveBars, DotMatrix, DonutChart, Gauge, OrbitGauge, RingStack, Heatmap, MilestoneTrack; `d3-scale` + `d3-shape` for the scales and paths of LineChart, BarChart and ChartCard | Keeps charts on Diako's tokens and motion rules, and small. |

Not used: Radix UI, `vaul` (its repository now carries an unmaintained notice; Base UI `Drawer` replaces it), `cmdk` (Base UI `Dialog` + `Autocomplete` covers the palette), `input-otp` (Base UI `OTPField`), a separate Jalali date library.

## Folder structure

```
src/
  styles/
    tokens.css            # generated from tokens.json (Tailwind theme + variables)
    globals.css           # @import "./tokens.css"; base rules (font, dir, focus, reduced motion, --hl-dir)
  lib/
    cn.ts                 # clsx + tailwind-merge
    diako-provider.tsx     # DiakoProvider: theme, dir, locale, panel → attributes on <html>; useDirection(), useLocale()
    format.ts             # Intl number/date helpers (fa-IR, Persian calendar)
    motion.ts             # motionTokens(), useReveal, useCountUp, useMagnetic, useSharedIndicator, useTypeOnce
  components/
    ui/          button, icon-button, button-group, split-button, segmented-control, link, badge, status-dot, avatar, kbd, spinner,
                 divider, input, textarea, number-input, password-input, otp-input, select, combobox, tag-input, checkbox, radio-group,
                 switch, slider, form-field, form-section, file-upload, rating, choice-card, input-group, inline-edit, swatch-picker,
                 date-picker, date-range-picker, card, stat-card, progress, skeleton, empty-state, alert, tooltip, toast, tabs,
                 breadcrumb, pagination, dropdown-menu, modal, confirm-dialog, drawer, bottom-sheet, popover, hover-card, coachmark,
                 notification-panel, command-palette, chip, list, description-list, timeline, accordion, code-block, user-cell,
                 comment, kanban-board, pricing-card, progress-ring, rank-list, profile-header, banner, loading-overlay,
                 error-state, onboarding-checklist, stepper, tree-view, side-tabs, filter-bar, bottom-nav, copy-button,
                 data-table, table-toolbar
    charts/      sparkline, bar-chart, line-chart, chart-card, donut-chart, gauge, heatmap
    signature/   bento-grid, tile, stat-tile, figure, hero-band, date-disc, ring-button, cta-button, floating-rail,
                 slide-toggle, dash-pager, orbit-gauge, dot-matrix, ring-stack, wave-bars, milestone-track, scale-rating,
                 notch-card, promo-tile
    layout/      app-shell, sidebar, topbar, top-nav, page-header, section-header, grid, auth-card
  themes/
    default.css  <panel>.css   # a panel theme = overrides of role and component tokens only
  index.ts                     # public exports
scripts/
  build-tokens.ts              # tokens.json → src/styles/tokens.css (+ tokens.vars.css for previews)
```

## DiakoProvider

Diako never depends on a router or a server framework. One provider owns the document attributes:

```tsx
export function DiakoProvider({ theme = "light", dir, locale = "en", panel, children }: DiakoProviderProps) {
  const resolvedDir = dir ?? (locale === "fa" ? "rtl" : "ltr");
  React.useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = resolvedDir;
    html.dataset.theme = theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
    if (panel) html.dataset.panel = panel; else delete html.dataset.panel;
  }, [theme, resolvedDir, locale, panel]);
  return <DirectionProvider direction={resolvedDir}>{children}</DirectionProvider>;
}
```

With `theme="system"`, also subscribe to the media query and update `data-theme` when it changes. For a flash-free first paint, set the same four attributes in `index.html` before the bundle loads.

## Tokens to Tailwind v4

`scripts/build-tokens.ts` reads `tokens.json` and writes two files; never edit either by hand. Aliases (`"{neutral-50}"`) compile to `var(--neutral-50)`.

- **`tokens.vars.css`**: every token as a plain CSS variable per theme (`:root` / `[data-theme="dark"]`), the composed `--shadow-focus`, the type classes and the Persian font rule. No Tailwind. The previews link it, and any non-Tailwind consumer can use it.
- **`tokens.css`**: the same variables plus the Tailwind theme, in three parts:

```css
@import "tailwindcss";
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root, [data-theme="light"] { --bg-surface: var(--neutral-50); --text-primary: var(--neutral-950); /* … */ }
[data-theme="dark"]        { --bg-surface: var(--neutral-925); /* … */ --shadow-md: /* dark value */; }
:root { --space-4: 16px; --control-md: 40px; /* … tokens with no Tailwind namespace */ }
:root, [data-theme], [data-panel] {
  --shadow-focus: 0 0 0 var(--focus-offset) var(--focus-gap),
    0 0 0 calc(var(--focus-offset) + var(--focus-width)) var(--focus-ring);
}

/* 1. Literal theme values: radius, easing, font families, breakpoints, type styles, spacing.
      Tailwind emits each as a :root variable with the SAME name components use (--radius-card, --ease-expo,
      --font-sans), so names stay stable and panel themes can override them. */
@theme {
  --radius-card: 24px;            /* → rounded-card */
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1); /* → ease-expo */
  --shadow-*: initial;            /* shadows are not theme values, see 3. */
  --font-sans: Urbanist, Vazirmatn, system-ui, sans-serif;
  --breakpoint-lg: 1024px;
  --spacing: 4px;                 /* → p-6 = 24px = space-6 */
  --text-h1: 32px; --text-h1--line-height: 40px; --text-h1--font-weight: 500;
}

/* 2. Colours: Tailwind's colour utilities read only --color-*, so each token gets a utility name that is
      unique and reads cleanly. The CSS variable names do not change. */
@theme inline {
  --color-*: initial;
  --color-surface: var(--bg-surface);       /* bg-surface */
  --color-primary: var(--text-primary);     /* text-primary */
  --color-subtle: var(--border-subtle);     /* border-subtle */
  --color-field: var(--field-bg);           /* bg-field */
  --color-field-line: var(--field-border);  /* border-field-line */
  --color-on-selected: var(--selected-text);/* text-on-selected */
  /* … every colour token: see naming-map.md */
}

/* 3. Shadows: Tailwind parses --shadow-* theme values and inlines them into the utility, which would freeze the
      light value in dark mode and corrupt the composed focus ring. Each shadow is a utility that reads its variable. */
@utility shadow-popover { box-shadow: var(--shadow-popover); }
@utility shadow-focus   { box-shadow: var(--shadow-focus); }
/* … one per shadow token */
```

No theme variable may reference its own name (`--radius-lg: var(--radius-lg)` is a cycle); the build script asserts this. The generated file has been compiled with Tailwind v4.1 to confirm every utility named in this guide exists and that shadows resolve per theme.

### Utility naming map

The rule, applied by `build-tokens.ts` (full table in `naming-map.md`):

| Token pattern | Utility name | Example |
|---|---|---|
| `bg-X` | `X` | `bg-surface` → `bg-surface`, `bg-hover` → `bg-hover` |
| `text-X` | `X` | `text-primary` → `text-primary`, `text-muted` → `text-muted` |
| `border-X` | `X` | `border-subtle` → `border-subtle`, `border-strong` → `border-strong` |
| `X-bg`, `X-bg-Y` | `X`, `X-Y` | `field-bg` → `bg-field`, `button-primary-bg-hover` → `bg-button-primary-hover` |
| `X-border`, `X-border-Y` | `X-line`, `X-line-Y` | `field-border` → `border-field-line`, `card-border-hover` → `border-card-line-hover` |
| `X-text` where `X` is a fill | `on-X` | `selected-text` → `text-on-selected`, `button-primary-text` → `text-on-button-primary` |
| `X-text` where `X` is a hue or a role with no fill | `X-ink` | `brand-text` → `text-brand-ink`, `danger-text` → `text-danger-ink`, `tab-text` → `text-tab-ink` |
| collisions | renamed | `text-inverse` → `on-inverse`, `bg-disabled` → `disabled-fill` |
| everything else | unchanged | `brand`, `on-brand`, `accent-subtle`, `chart-1`, `neutral-500` |

Rules:

- Spacing utilities use the 4px scale, so `gap-2` = `space-2`, `p-6` = `space-6`. Tokens without a Tailwind namespace are used as variables: `h-(--control-md)`, `w-(--sidebar-width)`, `duration-(--duration-fast)`, `px-(--pad-control-x)`.
- No arbitrary colour, radius or shadow values (`bg-[#…]`, `rounded-[10px]`) anywhere. If a value is missing, add a token.
- Dark mode needs no `dark:` utilities for colour: tokens switch by `data-theme`. Use `dark:` only for non-token differences.

## Theming a second panel

A panel theme is a CSS file that overrides role and component tokens under a scope, loaded after `tokens.css`:

```css
/* themes/customer.css — squarer, violet selection, shadowed cards */
[data-panel="customer"] {
  --radius-control: 8px;  --radius-field: 8px;  --radius-card: 12px;  --radius-tile: 16px;
  --selected-bg: var(--brand);  --selected-bg-hover: var(--brand-hover);  --selected-text: var(--on-brand);
  --sidebar-item-active: var(--brand-subtle);  --sidebar-item-active-text: var(--brand-text);
  --button-primary-bg: var(--brand);  --button-primary-bg-hover: var(--brand-hover);  --button-primary-text: var(--on-brand);
  --card-border: transparent;  --shadow-card: var(--shadow-sm);
}
```

Components must read role and component tokens (`rounded-control`, `bg-button-primary`, `border-field-line`), never the semantic or primitive token behind them, or a theme cannot reach them. `DiakoProvider panel="customer"` sets `data-panel` on `<html>`; the focus ring follows automatically because `--shadow-focus` is re-declared under `[data-panel]`.

## Component pattern

```tsx
// components/ui/button.tsx
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";

const button = cva(
  "inline-flex items-center justify-center gap-(--gap-inline) rounded-control font-medium whitespace-nowrap select-none " +
  "transition-[background-color,border-color,transform] duration-(--duration-fast) ease-standard " +
  "active:scale-(--scale-press) active:duration-(--duration-micro) " +
  "focus-visible:outline-none focus-visible:shadow-focus " +
  "disabled:opacity-(--opacity-disabled) disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:   "bg-button-primary text-on-button-primary hover:bg-button-primary-hover",
        brand:     "bg-button-brand text-on-button-brand hover:bg-button-brand-hover active:bg-button-brand-pressed",
        secondary: "bg-button-secondary text-on-button-secondary border border-button-secondary-line hover:bg-button-ghost-hover",
        soft:      "bg-button-soft text-on-button-secondary hover:bg-button-ghost-hover",
        ghost:     "text-on-button-secondary hover:bg-button-ghost-hover",
        danger:    "bg-button-danger text-on-button-danger hover:bg-button-danger-hover",
        link:      "text-link underline underline-offset-[3px] px-0",
      },
      size: {
        sm: "h-(--control-sm) px-(--pad-control-x-sm) text-label-sm",
        md: "h-(--control-md) px-(--pad-control-x) text-label",
        lg: "h-(--control-lg) px-(--pad-control-x-lg) text-label-lg",
      },
      block: { true: "flex w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({ ref, render, variant, size, block, loading = false, disabled = false, type, onClick, className, ...props }: ButtonProps) {
  const isNativeButton = render === undefined;
  const inactive = loading || disabled;
  // A disabled native button leaves the tab order; a loading one keeps focus and is only aria-disabled.
  const nativeDisabled = isNativeButton && disabled;
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    state: { disabled, loading },
    props: mergeProps<"button">(
      {
        className: cn(button({ variant, size, block }), className),
        type: isNativeButton ? (type ?? "button") : type, // never submits a form by accident
        disabled: nativeDisabled || undefined,
        "aria-disabled": (inactive && !nativeDisabled) || undefined,
        "aria-busy": loading || undefined,
        "data-loading": loading || undefined,
        onClick: (event) => (inactive ? event.preventDefault() : onClick?.(event)),
      },
      props,
    ),
  });
}
```

`<Button render={<a href="/reports" />}>Reports</Button>` renders a link with Button's classes and behaviour; a router link works the same way (`render={<RouterLink to="/reports" />}`).

Every component follows the same contract:

- A plain function component; `ref` arrives as a prop and is passed to the root element (or to `useRender`).
- `className` merged last with `cn`; remaining native props spread on the root.
- Variants are string-literal unions (`variant`, `size`, `tone`), never one boolean per variant.
- Composition over configuration: slots (`leadingIcon`, `actions`, `footer`) and Base UI's `render` prop for polymorphism.
- State is exposed as Base UI data attributes, ARIA attributes, or Diako's own `data-*` hooks, and styled from those.
- No component reads the theme or direction to pick a colour or side. Direction-dependent behaviour (arrow keys, slide direction) comes from Base UI's DirectionProvider or `useDirection()`.
- Strings shown to users are props; components ship no hard-coded copy except overridable `aria-label` defaults.

## Direction and locale

- `DiakoProvider` sets `lang`, `dir`, `data-theme` and `data-panel` on `<html>`; `locale="fa"` implies `dir="rtl"` unless `dir` is given.
- Use Tailwind logical utilities only: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `border-s`, `border-e`, `rounded-s-*`, `rounded-e-*`, `text-start`, `text-end`. Lint against `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`.
- Flip directional icons with `rtl:-scale-x-100` (the `.hl-icon--flip` rule).
- AppShell is a flex row with the Sidebar first in the DOM, so it lands on the left in LTR and the right in RTL. `sidebarSide="end"` adds `flex-row-reverse`.
- Built-in texts ("Cancel", "Next page", what screen readers hear) follow the locale: each component keeps its English and Persian words in a `TEXT` table read with `useText()`. A label prop always wins. "Default …" in `index.d.ts` names the English word.
- What people type is read in Persian and Arabic digits too, and searches treat ي/ی and ك/ک as one letter (`latinDigits`, `searchText` in `lib/format.ts`).
- `lib/format.ts`: `formatNumber(n, locale)`, `formatPercent`, `formatDate` (Persian calendar for `fa`). Never concatenate signs and digits by hand.
- Wrap emails, hostnames, codes and chart plots in `dir="ltr"`.

## Motion

Follow `MOTION.md` exactly. In short: port the transitions and keyframes from `components.css`, keep them on `transform` and `opacity` (plus the three documented layout animations), drive popup enter/exit with Base UI's `data-starting-style` / `data-ending-style`, and add the hooks in `lib/motion.ts` (`motionTokens`, `useReveal`, `useCountUp`, `useMagnetic`, `useSharedIndicator`, `useTypeOnce`). GSAP is imported dynamically inside those hooks, never at a module's top level. Add `--hl-dir` to `globals.css` and multiply every horizontal offset by it. Add a Playwright check that sets `prefers-reduced-motion: reduce` and asserts `document.getAnimations()` is empty after load.

## Build order

1. **Foundation:** `scripts/build-tokens.ts` → `tokens.css` + `tokens.vars.css`; fonts; `globals.css`; `DiakoProvider`; `lib/motion.ts`; a token page with theme, direction and panel switches.
2. **Primitives:** Button, IconButton, ButtonGroup, SplitButton, Link, Badge, StatusDot, Avatar, Kbd, Spinner, Divider, Input, Textarea, NumberInput, PasswordInput, Checkbox, Radio, Switch, FormField, Select.
3. **Signature:** Tile, BentoGrid, Figure, StatTile, RingButton, CtaButton, DateDisc, SlideToggle, DashPager, FloatingRail, then OrbitGauge, DotMatrix, RingStack, WaveBars, MilestoneTrack, ScaleRating, NotchCard, PromoTile, HeroBand.
4. **Containers and feedback:** Card, StatCard, Progress, Skeleton, EmptyState, Alert, Banner, Tooltip, Toast (+ `useToast`), LoadingOverlay.
5. **Navigation and overlays:** Tabs, SegmentedControl, Breadcrumb, Pagination, DropdownMenu, Modal, ConfirmDialog, Drawer, Chip.
6. **Layout:** Sidebar, Topbar, TopNav, PageHeader, SectionHeader, Grid, AppShell (Drawer below `bp-lg`, BottomNav below `bp-sm`), AuthCard.
7. **Data:** TableToolbar, DataTable, ChartCard, List, DescriptionList, Timeline, Accordion, RankList, KanbanBoard, and the charts.
8. **Advanced forms and overlays:** Combobox, TagInput, DatePicker, DateRangePicker, Slider, OTPInput, FileUpload, ChoiceCard, InputGroup, InlineEdit, SwatchPicker, FormSection, Popover, HoverCard, CommandPalette, NotificationPanel, BottomSheet, Coachmark/Tour, Stepper, TreeView.
9. **Demo:** one page per locale with a theme, direction and panel switch, composing HeroBand → BentoGrid (StatTiles, OrbitGauge, DotMatrix, WaveBars, PromoTile) → Tabs → DataTable.

## Definition of done, per component

- Matches its `preview.html` in light and dark, LTR and RTL.
- Every state in its README is reachable by mouse and keyboard; the focus ring is `shadow-focus`.
- Reads role and component tokens; no raw colour, radius, shadow or duration values; no physical-direction utilities.
- Text contrast ≥ 4.5:1 and control boundaries ≥ 3:1 in both themes.
- Motion matches its `MOTION.md` row and disappears under reduced motion.
- Props match `index.d.ts`; the JavaScript build exports the same API; a story (or demo section) shows variants × sizes × states × direction.

---

# Part 3 — MOTION.md

# Motion and micro-interactions

People use a panel for hours a day. Motion in Diako exists to make each action feel answered and each state change easy to follow, and it must cost almost nothing. This file is the contract: where any other document disagrees with it, this file wins.

## The three classes

| Class | When | Duration | Easing | Examples |
|---|---|---|---|---|
| **Feedback** | Answers a pointer or key, immediately | `duration-micro` (press) to `duration-fast` (hover, focus) | `ease-standard` | press scale, icon nudge, ring darkens, row hover |
| **State** | A control or surface changes state | `duration-base` to `duration-slow` | `ease-expo` for anything that slides, `ease-spring` for small pops, `ease-enter` / `ease-exit` for popups and overlays | check draws, switch thumb, sliding thumb, tab indicator, menu open, modal |
| **Entrance** | Content appears for the first time in a view | `duration-slower`, staggered by `stagger-step` (or `stagger-dense` for dots and bars) | `ease-expo` | tiles rise, figure counts up, arc draws, bars grow, dots fill |

Two values are fixed for the whole system: **press** is always `scale-press` over `duration-micro`, and every **sliding selection indicator** (Tabs, SlideToggle, Sidebar pill, FloatingRail disc) moves with `duration-slow` + `ease-expo`.

## Rules

1. **Animate only `transform` and `opacity`** (plus colour: `color`, `background-color`, `border-color`, `stroke`, `fill`, and `stroke-dashoffset` on small SVG arcs and check marks). Never animate `width`, `height`, `inline-size`, `block-size`, `top`, `left`, `inset`, `margin`, `padding`, `box-shadow`, `filter`, `backdrop-filter` or `border-radius`. Size changes use `scale`; position changes use `translate`. Bars and fills that show a value are full-size elements scaled with `scaleX` / `scaleY` from a direction-aware `transform-origin`.

   **Exceptions: exactly three layout animations.** Each runs once, on a user action, on one element at a time:
   1. *Disclosure:* Accordion and Collapsible panels animate their height through Base UI's `--accordion-panel-height` / `--collapsible-panel-height` (`duration-base`, `ease-standard`).
   2. *Dismissal:* a dismissed Alert or Banner first fades out (`duration-fast`), then its `.hl-collapse` wrapper closes with `grid-template-rows: 1fr → 0fr` (`duration-base`), then the element is removed. Fade first, so the collapse moves only empty space.
   3. *Sidebar collapse:* the Sidebar animates `inline-size` between `sidebar-width` and `sidebar-width-collapsed` (`duration-slow`, `ease-standard`). The main column reflows once per toggle; nothing else animates during it.
2. **Hover never resizes.** Hover changes a fill or colour, or nudges an inner icon by `travel-xs`. Interactive Tiles and Cards may lift with `translateY`. Two documented exceptions scale on hover, both small free-standing round targets with nothing around them to push: the ScaleRating disc and the Slider thumb, to `scale-hover`.
3. **CSS first.** Every feedback and state interaction in this system is a CSS transition or keyframe in `components.css` and needs no JavaScript. Ship them as CSS (Tailwind `transition-*` utilities, data-attribute and ARIA variants).
4. **Popups use Base UI's lifecycle.** Base UI sets `[data-starting-style]` on the first frame after mount and `[data-ending-style]` while closing, keeps the element mounted until its transition ends, and marks the settled states with `[data-open]` / `[data-closed]`. Write enter and exit as **transitions** keyed on those two attributes (a transition can be interrupted midway; a keyframe cannot) and use `var(--transform-origin)` so menus grow from their trigger. Base UI sets no `data-state` attribute.
5. **GSAP for four things only:** the magnetic pull of `CtaButton`, figure count-up, the glide of a shared selection indicator that CSS cannot express (FloatingRail disc, Sidebar pill), and page-enter orchestration when CSS stagger is not enough. Load it lazily: `const { gsap } = await import("gsap")` inside the hook, after first paint. No ScrollSmoother, no ScrollTrigger scrubbing, no SplitText on body copy, no smooth-scroll libraries. Tabs use Base UI's `Tabs.Indicator` and a CSS transition, not GSAP.
6. **Entrances run once.** One shared `IntersectionObserver` (`threshold: 0.2`, no bottom margin, or the last element of a page could never enter) sets `data-reveal` and then unobserves. Never re-trigger on scroll back.
7. **Stagger caps.** `stagger-step` staggers at most 12 siblings (tiles, cards, rows); the rest appear with the twelfth. `stagger-dense` staggers marks (DotMatrix dots, WaveBars bars) and caps at 60. Charts with many bars (BarChart, ChartCard) do not stagger: all bars grow together. No more than ~30 elements animating in the same frame.
8. **Loops only while something is happening.** A looping animation is allowed only while a loading or live state is active, and stops the moment that state ends. The complete list: Spinner (`.hl-spinner`, while loading); typing dots (`.hl-dots`, while generating or streaming); Skeleton shimmer (while loading); indeterminate ProgressRing (while loading); StatusDot `--pulse` (only with `data-live="true"`). The unread-dot ping runs three times and stops, so it is not a loop. Nothing else loops: no idle pulses, no drifting patterns, no blinking carets drawn in CSS (inputs use the native caret, tinted with `caret-color`).
9. **No permanent `will-change`.** Let the browser promote during the animation. If a GSAP tween needs it, set it in `onStart` and clear it in `onComplete`.
10. **Tables and long lists do not animate rows.** Row hover is a colour change only. Virtualised lists never stagger.
11. **Hover motion is gated** by `@media (hover: hover)`, so touch devices skip it.
12. **Reduced motion:** under `prefers-reduced-motion: reduce` every transition and keyframe collapses to an instant state change, count-ups show the final value, typing shows the full text, and the allowed loops stop (a static Spinner ring stays visible). In GSAP use `gsap.matchMedia()` and create tweens only inside `(prefers-reduced-motion: no-preference)`. Base UI waits for transitions to end before unmounting; with transitions removed it unmounts immediately.
13. **Never block input.** Controls are clickable from the first frame of their entrance; overlays accept input while they animate in; nothing waits for an animation to finish except a destructive confirm.
14. **Budget check:** on a mid-range laptop with 4× CPU throttling in Chrome DevTools, a dashboard load holds 60fps with no long task over 50ms caused by animation code. Motion JavaScript (GSAP core + hooks) stays under 30 kB gzipped and off the critical path.

## Direction

`--hl-dir` is `1` on `:root` and `-1` under `[dir="rtl"]`. Every horizontal offset multiplies by it: `translateX(calc(var(--travel-sm) * var(--hl-dir)))`. In GSAP read it once per tween: `const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1`. Fills scaled with `scaleX` take `transform-origin: left` in LTR and `right` in RTL. Vertical motion and rotation do not change.

## Micro-interaction catalogue

Each row is one interaction. "Trigger → motion" is the whole spec; tokens are the values. "CSS" means it needs no JavaScript beyond setting a state attribute, and `components.css` carries a reference rule for it unless the row says "no reference rule".

| Component | Trigger → motion | Tokens | How |
|---|---|---|---|
| Button, CtaButton, Chip, Pagination item, NavItem, TopNav link, SegmentedControl item | press → scale to `scale-press` and back | `scale-press`, `duration-micro` | CSS |
| Button with trailing icon, Link with arrow | hover → icon moves `travel-xs` toward inline-end | `travel-xs`, `duration-fast`, `ease-expo` | CSS |
| CtaButton | hover → arrow disc slides `travel-sm` toward inline-end; optional magnetic pull ≤ 6px (`pointer: fine` only), released with spring | `travel-sm`, `duration-base`, `ease-expo`, `ease-spring` | CSS (+ GSAP `quickTo` for magnetic) |
| RingButton `turn` | hover → plus rotates 90° | `duration-base`, `ease-expo` | CSS |
| RingButton `tilt` | hover → arrow moves `travel-xs` along its diagonal | `travel-xs` | CSS |
| RingButton `ring` (bell) | hover → swings once, pivot at the top | `duration-slower` | CSS keyframe, 1 iteration |
| Unread dot | on mount → pings 3 times, then rests | `ease-expo` | CSS keyframe, 3 iterations |
| Sidebar NavItem, SideTabs, Menu item | hover → leading icon moves `travel-xs` toward inline-end | `travel-xs`, `duration-fast` | CSS |
| Tabs indicator | selection changes → the underline / pill glides to the new tab | `duration-slow`, `ease-expo` | Base UI `Tabs.Indicator` + CSS transition on `transform` |
| Sidebar active pill, FloatingRail selected disc | selection changes → the indicator glides to the new item | `duration-slow`, `ease-expo` | `useSharedIndicator` (one indicator element, `translate` + `scaleX`) |
| SlideToggle | selection changes → thumb slides; labels cross-fade colour | `duration-slow`, `ease-expo`, `duration-base` | CSS (`--_i` index) |
| Checkbox | check → box pops, the tick draws itself 40ms later | `scale-pop`, `duration-base`, `ease-spring`, `ease-expo` | CSS |
| Radio | select → dot scales from 0 | `duration-base`, `ease-spring` | CSS |
| Switch | press → thumb widens; toggle → thumb travels with a small overshoot | `duration-micro`, `duration-base`, `ease-spring` | CSS |
| Input, Select, OTP cell | focus → border colour and focus ring fade in | `duration-fast` | CSS |
| FormField error | invalid → message fades in and rises `travel-sm`; the field does not shake | `travel-sm`, `duration-base`, `ease-expo` | CSS |
| Badge count, delta badge | mount or value change → pop | `scale-pop`, `duration-slow`, `ease-spring` | CSS keyframe |
| StatTile / Figure, StatCard | first view → number counts up; delta badge pops after. Value change → counts from the old value, slower so the digits read as ticking | first view `duration-slower`, `ease-expo`; change `duration-slower` × 1.5, `ease-standard` | `useCountUp` (GSAP on a number, written to `textContent`; `tabular-nums` keeps width stable) |
| StatTile period change | value cross-fades | `duration-fast` out, `duration-base` in | CSS, no reference rule (render old and new value stacked during the swap) |
| ScaleRating | hover → disc to `scale-hover` (exception, rule 2); select → disc turns `selected-bg`, dot pops | `scale-hover`, `ease-spring` | CSS |
| Slider thumb | hover → `scale-hover` (exception, rule 2) | `scale-hover`, `duration-fast`, `ease-spring` | CSS |
| DashPager | page changes → dot stretches to a dash by `scaleX` | `duration-base`, `ease-expo` | CSS |
| Progress | value changes → fill scales with `scaleX(value / 100)` from inline-start | `duration-slow`, `ease-standard` | CSS |
| RankList | first view → share bars scale in from inline-start, staggered | `duration-slow`, `stagger-step` | CSS |
| Stepper | step completes → connector fills with `scaleX` from inline-start | `duration-slow` | CSS |
| Tile `--interactive`, NotchCard | hover → lifts `travel-sm`; press → 0.99 | `travel-sm`, `duration-base`, `ease-expo` | CSS |
| Card `--interactive` | hover → lifts `travel-xs` | `travel-xs`, `duration-base` | CSS |
| AvatarGroup | hover an avatar → rises `travel-xs` | `travel-xs`, `duration-fast` | CSS |
| BentoGrid | first view → tiles rise `travel-lg` and fade, staggered | `travel-lg`, `stagger-step`, `duration-slower`, `ease-expo` | CSS (`[data-reveal]` + `--i`) |
| EmptyState | first view → rises `travel-md` and fades | `travel-md`, `duration-base` | CSS |
| OrbitGauge, RingStack, ProgressRing, Gauge | first view → arc draws from 0; later → eases to the new value | `duration-slower`, `ease-expo` | CSS (`stroke-dashoffset`) |
| WaveBars | first view → bars grow from the midline, staggered; hover → colour only | `stagger-dense`, `duration-slower` | CSS (`scaleY`) |
| BarChart, ChartCard bars | first view → all bars grow together from the baseline | `duration-slower`, `ease-expo` | CSS (`scaleY`) |
| DotMatrix | first view → dots scale in, staggered, max 60 | `stagger-dense`, `duration-slow` | CSS |
| LineChart, ChartCard line, Sparkline | first view → line draws left to right | `duration-slower`, `ease-standard` | CSS `stroke-dashoffset` with `pathLength="1"` |
| MilestoneTrack | first view → stems grow up, flags fade, `stagger-step` × 2 apart | `duration-base` | CSS |
| HeroBand | once per session → greeting types at 24ms per character; the prompt then uses the native caret (`caret-color: brand`) | — | `useTypeOnce` (no library) |
| DateDisc | at midnight → old number moves up `travel-sm` and fades, new one rises in | `duration-base` | CSS, no reference rule (same stacked swap as StatTile) |
| DropdownMenu, Popover, HoverCard, Select list, DatePicker, NotificationPanel | open → scale 0.96 → 1 and fade from `--transform-origin`; close → fade, faster | `duration-base`, `ease-enter`, `duration-fast`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| Tooltip | open → fade and shift `travel-sm` from its side | `travel-sm`, `duration-fast` | CSS on `data-starting-style` / `data-ending-style` + `data-side` |
| Modal, ConfirmDialog, CommandPalette | open → scrim fades; dialog scales 0.96 → 1 and fades; close → 0.98 and fade | `duration-slow`, `ease-enter`, `duration-base`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| Drawer | open → slides from its edge (x × `--hl-dir`); close → back, faster | `duration-slow`, `ease-enter`, `duration-base`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| BottomSheet | open → rises from the bottom; swipe down dismisses | `duration-slow`, `ease-enter` | Base UI Drawer + CSS |
| Toast | in → rises `travel-md` and fades; out → fades | `travel-md`, `duration-base`, `duration-fast` | CSS on `data-starting-style` / `data-ending-style` |
| Accordion | toggle → chevron rotates 180°; panel height animates (exception 1) | `duration-base`, `ease-standard` | CSS on `--accordion-panel-height` |
| Alert, Banner | dismiss → fade, then collapse (exception 2), then remove | `duration-fast`, `duration-base` | CSS (`.hl-collapse[data-dismissing]`) |
| Sidebar | collapse / expand → width animates (exception 3) | `duration-slow`, `ease-standard` | CSS |
| PromoTile | dismiss → scale 0.96 and fade, then remove; the pattern never moves | `duration-base` | CSS |
| OnboardingChecklist | step done → check pops; all done → card fades out and a Toast confirms | `ease-spring`, `duration-base` | CSS |
| Skeleton | while loading → shimmer (allowed loop) | 1.4s linear | CSS |
| Spinner, typing dots, indeterminate ProgressRing | while loading or generating → spin / bounce (allowed loops) | 0.7s / 1s | CSS |
| StatusDot `--pulse` | while `data-live="true"` → pulse (allowed loop) | 1.6s | CSS |
| CopyButton | copied → icon swaps to a check with a pop for 2s | `scale-pop` | CSS (`data-copied`) + a 2s timer |
| KanbanCard | drag → 2° tilt and `shadow-popover` (set once at drag start, not animated) | — | dnd-kit |

## Hooks (`lib/motion.ts`)

```ts
motionTokens()                                                 // reads --duration-*, --ease-* from :root once and caches them
useReveal(ref, { once = true })                                // shared IntersectionObserver → sets data-reveal; children carry --i
useCountUp(ref, value, { duration = 0.6, format })             // lazy GSAP; writes textContent; final value immediately under reduced motion
useMagnetic(ref, { strength = 0.25, max = 6 })                 // lazy GSAP quickTo on pointermove; pointer: fine only; resets with back.out(1.7)
useSharedIndicator(listRef, activeIndex)                       // one indicator element: returns translate + scaleX styles; expo.out over duration-slow
useTypeOnce(ref, text, { key, cps = 40 })                      // sessionStorage key; skips under reduced motion
```

All refs are `React.RefObject<HTMLElement | null>`. Easing map for GSAP: `ease-standard` → `power2.out`, `ease-enter` → `power3.out`, `ease-exit` → `power2.in`, `ease-expo` → `expo.out`, `ease-spring` → `back.out(1.7)`.

## What Diako does not do

Parallax; scroll-jacking or smooth-scroll; background gradients or patterns that drift; blur or glass transitions; shaking fields on error; icons that bounce or pulse while idle; hover effects that move or resize neighbouring layout; page transitions longer than `duration-base`; animating a table's rows; confetti.

---

# Part 4 — Tokens (from tokens.json)

## Color

| Token | Light | Dark | Usage |
|---|---|---|---|
| `neutral-0` | `#ffffff` | `#ffffff` | Primitive neutral step 0. Reference only through a semantic token; never use directly in components. |
| `neutral-50` | `#f5f4f7` | `#f5f4f7` | Primitive neutral step 50. Reference only through a semantic token; never use directly in components. |
| `neutral-100` | `#eceaf0` | `#eceaf0` | Primitive neutral step 100. Reference only through a semantic token; never use directly in components. |
| `neutral-200` | `#e2e0e8` | `#e2e0e8` | Primitive neutral step 200. Reference only through a semantic token; never use directly in components. |
| `neutral-300` | `#d3d0db` | `#d3d0db` | Primitive neutral step 300. Reference only through a semantic token; never use directly in components. |
| `neutral-400` | `#a5a2b0` | `#a5a2b0` | Primitive neutral step 400. Reference only through a semantic token; never use directly in components. |
| `neutral-450` | `#9390a0` | `#9390a0` | Primitive neutral step 450. Reference only through a semantic token; never use directly in components. |
| `neutral-500` | `#85828f` | `#85828f` | Primitive neutral step 500. Reference only through a semantic token; never use directly in components. |
| `neutral-600` | `#686573` | `#686573` | Primitive neutral step 600. Reference only through a semantic token; never use directly in components. |
| `neutral-700` | `#55535e` | `#55535e` | Primitive neutral step 700. Reference only through a semantic token; never use directly in components. |
| `neutral-800` | `#33313b` | `#33313b` | Primitive neutral step 800. Reference only through a semantic token; never use directly in components. |
| `neutral-850` | `#26242d` | `#26242d` | Primitive neutral step 850. Reference only through a semantic token; never use directly in components. |
| `neutral-900` | `#1c1b21` | `#1c1b21` | Primitive neutral step 900. Reference only through a semantic token; never use directly in components. |
| `neutral-925` | `#151419` | `#151419` | Primitive neutral step 925. Reference only through a semantic token; never use directly in components. |
| `neutral-950` | `#0b0b0d` | `#0b0b0d` | Primitive neutral step 950. Reference only through a semantic token; never use directly in components. |
| `violet-50` | `#f5f0ff` | `#f5f0ff` | Primitive violet step 50. Reference only through a semantic token; never use directly in components. |
| `violet-100` | `#ece4ff` | `#ece4ff` | Primitive violet step 100. Reference only through a semantic token; never use directly in components. |
| `violet-200` | `#d9c8ff` | `#d9c8ff` | Primitive violet step 200. Reference only through a semantic token; never use directly in components. |
| `violet-300` | `#b9a0ff` | `#b9a0ff` | Primitive violet step 300. Reference only through a semantic token; never use directly in components. |
| `violet-400` | `#9f7bff` | `#9f7bff` | Primitive violet step 400. Reference only through a semantic token; never use directly in components. |
| `violet-450` | `#8448ff` | `#8448ff` | Primitive violet step 450. Reference only through a semantic token; never use directly in components. |
| `violet-500` | `#7c3fff` | `#7c3fff` | Primitive violet step 500. Reference only through a semantic token; never use directly in components. |
| `violet-600` | `#6a1ff2` | `#6a1ff2` | Primitive violet step 600. Reference only through a semantic token; never use directly in components. |
| `violet-700` | `#5a14d9` | `#5a14d9` | Primitive violet step 700. Reference only through a semantic token; never use directly in components. |
| `violet-800` | `#4c0fbd` | `#4c0fbd` | Primitive violet step 800. Reference only through a semantic token; never use directly in components. |
| `violet-950` | `#261a47` | `#261a47` | Primitive violet step 950. Reference only through a semantic token; never use directly in components. |
| `lime-50` | `#f3fde6` | `#f3fde6` | Primitive lime step 50. Reference only through a semantic token; never use directly in components. |
| `lime-100` | `#e6fbcf` | `#e6fbcf` | Primitive lime step 100. Reference only through a semantic token; never use directly in components. |
| `lime-200` | `#d2f9a6` | `#d2f9a6` | Primitive lime step 200. Reference only through a semantic token; never use directly in components. |
| `lime-300` | `#b9f77c` | `#b9f77c` | Primitive lime step 300. Reference only through a semantic token; never use directly in components. |
| `lime-400` | `#a0f74f` | `#a0f74f` | Primitive lime step 400. Reference only through a semantic token; never use directly in components. |
| `lime-500` | `#8cf22a` | `#8cf22a` | Primitive lime step 500. Reference only through a semantic token; never use directly in components. |
| `lime-600` | `#7ce015` | `#7ce015` | Primitive lime step 600. Reference only through a semantic token; never use directly in components. |
| `lime-700` | `#4a9a00` | `#4a9a00` | Primitive lime step 700. Reference only through a semantic token; never use directly in components. |
| `lime-800` | `#2f6b00` | `#2f6b00` | Primitive lime step 800. Reference only through a semantic token; never use directly in components. |
| `lime-900` | `#1c3009` | `#1c3009` | Primitive lime step 900. Reference only through a semantic token; never use directly in components. |
| `lime-950` | `#0f2e00` | `#0f2e00` | Primitive lime step 950. Reference only through a semantic token; never use directly in components. |
| `bg-canvas` | `#eceaf0` ← `{neutral-100}` | `#0b0b0d` | App backdrop behind the shell and the sidebar gutter. |
| `bg-surface` | `#f5f4f7` ← `{neutral-50}` | `#151419` | Main panel: page body, sidebar, topbar. |
| `bg-raised` | `#ffffff` ← `{neutral-0}` | `#1c1b21` | Cards, inputs, menus, dialogs: anything lifted off bg-surface. |
| `bg-sunken` | `#eceaf0` ← `{neutral-100}` | `#0b0b0d` | Wells on bg-surface or bg-raised: soft inputs, tracks, neutral badges, skeletons. |
| `bg-hover` | `#e2e0e8` ← `{neutral-200}` | `#26242d` | Hover fill for rows, ghost buttons, nav items and menu items. |
| `bg-inverse` | `#0b0b0d` ← `{neutral-950}` | `#f5f4f7` | Ink fill: primary button, active nav pill, selected control, tooltip, toast. |
| `bg-inverse-hover` | `#33313b` ← `{neutral-800}` | `#e2e0e8` | Hover of any bg-inverse fill. |
| `bg-overlay` | `rgba(11,11,13,0.45)` | `rgba(0,0,0,0.64)` | Scrim behind Modal and Drawer. |
| `text-primary` | `#0b0b0d` ← `{neutral-950}` | `#f5f4f7` | Headings, values, body copy on bg-canvas, bg-surface, bg-raised, bg-sunken, bg-hover. |
| `text-secondary` | `#55535e` ← `{neutral-700}` | `#a5a2b0` | Supporting copy and labels on bg-canvas, bg-surface, bg-raised, bg-sunken, bg-hover. |
| `text-muted` | `#686573` ← `{neutral-600}` | `#9390a0` | Captions, placeholders, table headers, axis labels on bg-canvas, bg-surface, bg-raised, bg-sunken. |
| `text-disabled` | `#a5a2b0` ← `{neutral-400}` | `#686573` | Disabled labels only. Below 4.5:1 by design; never for readable content. |
| `text-inverse` | `#ffffff` ← `{neutral-0}` | `#0b0b0d` | Text and icons on bg-inverse and bg-inverse-hover. |
| `border-subtle` | `#e2e0e8` ← `{neutral-200}` | `#26242d` | Hairline dividers: table rows, section rules, card outline. Decorative. |
| `border-default` | `#d3d0db` ← `{neutral-300}` | `#33313b` | Outline of secondary buttons, chips and cards that need more presence. Decorative. |
| `border-strong` | `#85828f` ← `{neutral-500}` | `#85828f` | Control boundaries that must be seen: input, checkbox, radio, switch-off track. 3:1 on bg-canvas, bg-surface, bg-raised. |
| `focus-ring` | `#6a1ff2` ← `{violet-600}` | `#b9a0ff` | Focus ring colour. 3:1 on every surface. shadow-focus is composed from focus-gap, focus-offset, focus-width and this token. |
| `focus-gap` | `#f5f4f7` ← `{neutral-50}` | `#151419` | Colour of the gap between an element and its focus ring (matches bg-surface). Re-point it when a panel changes its surface. |
| `brand` | `#6a1ff2` ← `{violet-600}` | `#7c3fff` | Violet brand fill: chart series, brand button, down-delta badge, progress value, map/alert markers. |
| `brand-hover` | `#5a14d9` ← `{violet-700}` | `#8448ff` | Hover of a brand fill. |
| `brand-pressed` | `#4c0fbd` ← `{violet-800}` | `#6a1ff2` | Pressed brand fill. |
| `brand-subtle` | `#ece4ff` ← `{violet-100}` | `#261a47` | Violet tint: selected row, highlighted chart range, soft brand badge. |
| `brand-text` | `#6a1ff2` ← `{violet-600}` | `#b9a0ff` | Links and violet text on bg-surface, bg-raised, bg-canvas, brand-subtle. |
| `on-brand` | `#ffffff` ← `{neutral-0}` | `#ffffff` | Text and icons on brand, brand-hover, brand-pressed. |
| `accent` | `#8cf22a` ← `{lime-500}` | `#8cf22a` | Lime fill: up-delta badge, positive highlight, success fill. Always carries on-accent text; never a mark on its own on light surfaces. |
| `accent-hover` | `#7ce015` ← `{lime-600}` | `#a0f74f` | Hover of an accent fill. |
| `accent-subtle` | `#e6fbcf` ← `{lime-100}` | `#1c3009` | Lime tint: soft success badge, success alert ground. |
| `accent-text` | `#2f6b00` ← `{lime-800}` | `#a0f74f` | Lime-family text on bg-surface, bg-raised, accent-subtle. |
| `on-accent` | `#0f2e00` ← `{lime-950}` | `#0f2e00` | Text and icons on accent and accent-hover. |
| `success` | `#8cf22a` ← `{accent}` | `#8cf22a` | Success fill. Light, so it differs from danger in lightness, not hue alone. Pair with a check icon or word. |
| `success-subtle` | `#e6fbcf` ← `{accent-subtle}` | `#1c3009` | Success tint ground. |
| `success-text` | `#2f6b00` ← `{accent-text}` | `#a0f74f` | Success text on bg-surface, bg-raised, success-subtle. |
| `on-success` | `#0f2e00` ← `{on-accent}` | `#0f2e00` | Text and icons on success. |
| `warning` | `#f5a300` ← `{amber-500}` | `#ffb224` | Warning fill. Pair with a triangle icon or word. |
| `warning-subtle` | `#fff1d1` ← `{amber-50}` | `#3a2a05` | Warning tint ground. |
| `warning-text` | `#8a5300` ← `{amber-800}` | `#ffc65c` | Warning text on bg-surface, bg-raised, warning-subtle. |
| `on-warning` | `#2b1a00` ← `{amber-975}` | `#2b1a00` | Text and icons on warning. |
| `danger` | `#d4213a` ← `{red-500}` | `#d4213a` | Destructive and error fill: danger button, error badge. Dark, so it reads apart from success without hue. |
| `danger-hover` | `#b5172f` ← `{red-600}` | `#b5172f` | Hover of a danger fill. |
| `danger-subtle` | `#fde7ea` ← `{red-50}` | `#3a1219` | Danger tint ground. |
| `danger-text` | `#b5172f` ← `{red-600}` | `#ff8a96` | Error text and invalid-field messages on bg-surface, bg-raised, danger-subtle. |
| `on-danger` | `#ffffff` ← `{neutral-0}` | `#ffffff` | Text and icons on danger and danger-hover. |
| `info` | `#0f6ad9` ← `{blue-500}` | `#0f6ad9` | Informational fill. |
| `info-subtle` | `#e1eeff` ← `{blue-50}` | `#0e2444` | Info tint ground. |
| `info-text` | `#0b55b3` ← `{blue-700}` | `#8dbdff` | Info text on bg-surface, bg-raised, info-subtle. |
| `on-info` | `#ffffff` ← `{neutral-0}` | `#ffffff` | Text and icons on info. |
| `sidebar-bg` | `#eceaf0` ← `{bg-canvas}` | `#0b0b0d` | Sidebar ground: the sidebar sits directly on the page ground, with no divider. |
| `sidebar-border` | `rgba(11,11,13,0)` | `rgba(255,255,255,0)` | Divider between sidebar and content. Invisible by default; give it border-subtle for a ruled layout. |
| `sidebar-text` | `#55535e` ← `{text-secondary}` | `#a5a2b0` | Resting nav item label and icon on sidebar-bg. |
| `sidebar-item-hover` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Nav item hover fill on sidebar-bg. |
| `sidebar-item-active` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Active nav item pill. |
| `sidebar-item-active-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Label and icon on sidebar-item-active. |
| `chart-1` | `#6a1ff2` ← `{brand}` | `#9f7bff` | Primary series: the focused line and highlighted bars. |
| `chart-2` | `#0b0b0d` ← `{neutral-950}` | `#f5f4f7` | Second series and point markers (ink). |
| `chart-3` | `#0f6ad9` ← `{blue-500}` | `#4d9bf5` | Third series. |
| `chart-4` | `#c26a00` ← `{amber-700}` | `#ffb224` | Fourth series. |
| `chart-5` | `#4a9a00` ← `{lime-700}` | `#8cf22a` | Fifth series; also the positive marker. |
| `chart-bar-muted` | `#d3d0db` ← `{neutral-300}` | `#33313b` | Out-of-focus bars and background series. |
| `chart-line-muted` | `#a5a2b0` ← `{neutral-400}` | `#686573` | Comparison lines behind the focused series. |
| `chart-grid` | `#e2e0e8` ← `{neutral-200}` | `#26242d` | Grid lines, axis baseline, range-scrubber track. |
| `red-50` | `#fde7ea` | `#fde7ea` | Primitive red step 50. Reference only through a semantic token; never use directly in components. |
| `red-300` | `#ff8a96` | `#ff8a96` | Primitive red step 300. Reference only through a semantic token; never use directly in components. |
| `red-500` | `#d4213a` | `#d4213a` | Primitive red step 500. Reference only through a semantic token; never use directly in components. |
| `red-600` | `#b5172f` | `#b5172f` | Primitive red step 600. Reference only through a semantic token; never use directly in components. |
| `red-950` | `#3a1219` | `#3a1219` | Primitive red step 950. Reference only through a semantic token; never use directly in components. |
| `amber-50` | `#fff1d1` | `#fff1d1` | Primitive amber step 50. Reference only through a semantic token; never use directly in components. |
| `amber-300` | `#ffc65c` | `#ffc65c` | Primitive amber step 300. Reference only through a semantic token; never use directly in components. |
| `amber-400` | `#ffb224` | `#ffb224` | Primitive amber step 400. Reference only through a semantic token; never use directly in components. |
| `amber-500` | `#f5a300` | `#f5a300` | Primitive amber step 500. Reference only through a semantic token; never use directly in components. |
| `amber-700` | `#c26a00` | `#c26a00` | Primitive amber step 700. Reference only through a semantic token; never use directly in components. |
| `amber-800` | `#8a5300` | `#8a5300` | Primitive amber step 800. Reference only through a semantic token; never use directly in components. |
| `amber-950` | `#3a2a05` | `#3a2a05` | Primitive amber step 950. Reference only through a semantic token; never use directly in components. |
| `amber-975` | `#2b1a00` | `#2b1a00` | Primitive amber step 975. Reference only through a semantic token; never use directly in components. |
| `blue-50` | `#e1eeff` | `#e1eeff` | Primitive blue step 50. Reference only through a semantic token; never use directly in components. |
| `blue-300` | `#8dbdff` | `#8dbdff` | Primitive blue step 300. Reference only through a semantic token; never use directly in components. |
| `blue-400` | `#4d9bf5` | `#4d9bf5` | Primitive blue step 400. Reference only through a semantic token; never use directly in components. |
| `blue-500` | `#0f6ad9` | `#0f6ad9` | Primitive blue step 500. Reference only through a semantic token; never use directly in components. |
| `blue-700` | `#0b55b3` | `#0b55b3` | Primitive blue step 700. Reference only through a semantic token; never use directly in components. |
| `blue-950` | `#0e2444` | `#0e2444` | Primitive blue step 950. Reference only through a semantic token; never use directly in components. |
| `link` | `#6a1ff2` ← `{brand-text}` | `#b9a0ff` | Inline links on bg-surface, bg-raised, bg-canvas. |
| `link-hover` | `#5a14d9` ← `{violet-700}` | `#d9c8ff` | Hovered link on bg-surface, bg-raised. |
| `bg-disabled` | `#eceaf0` ← `{neutral-100}` | `#1c1b21` | Fill of disabled controls. |
| `chart-positive` | `#4a9a00` ← `{lime-700}` | `#8cf22a` | Up/gain marks in charts (non-text). |
| `chart-negative` | `#d4213a` ← `{red-500}` | `#ff8a96` | Down/loss marks in charts (non-text). |
| `chart-seq-1` | `#ece4ff` ← `{violet-100}` | `#261a47` | Sequential ramp step 1 (lowest): heatmaps, density. |
| `chart-seq-2` | `#d9c8ff` ← `{violet-200}` | `#4c0fbd` | Sequential ramp step 2. |
| `chart-seq-3` | `#9f7bff` ← `{violet-400}` | `#6a1ff2` | Sequential ramp step 3. |
| `chart-seq-4` | `#6a1ff2` ← `{violet-600}` | `#9f7bff` | Sequential ramp step 4. |
| `chart-seq-5` | `#4c0fbd` ← `{violet-800}` | `#d9c8ff` | Sequential ramp step 5 (highest). |
| `button-primary-bg` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Primary Button fill. |
| `button-primary-bg-hover` | `#33313b` ← `{bg-inverse-hover}` | `#e2e0e8` | Primary Button hover and pressed fill. |
| `button-primary-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Primary Button label and icon. |
| `button-brand-bg` | `#6a1ff2` ← `{brand}` | `#7c3fff` | Brand Button fill. |
| `button-brand-bg-hover` | `#5a14d9` ← `{brand-hover}` | `#8448ff` | Brand Button hover. |
| `button-brand-bg-pressed` | `#4c0fbd` ← `{brand-pressed}` | `#6a1ff2` | Brand Button pressed. |
| `button-brand-text` | `#ffffff` ← `{on-brand}` | `#ffffff` | Brand Button label. |
| `button-secondary-bg` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Secondary Button fill. |
| `button-secondary-border` | `#d3d0db` ← `{border-default}` | `#33313b` | Secondary Button outline. |
| `button-secondary-text` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Secondary, soft and ghost Button label. |
| `button-soft-bg` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Soft Button fill. |
| `button-ghost-hover` | `#e2e0e8` ← `{bg-hover}` | `#26242d` | Hover fill of secondary, soft and ghost Buttons. |
| `button-danger-bg` | `#d4213a` ← `{danger}` | `#d4213a` | Danger Button fill. |
| `button-danger-bg-hover` | `#b5172f` ← `{danger-hover}` | `#b5172f` | Danger Button hover. |
| `button-danger-text` | `#ffffff` ← `{on-danger}` | `#ffffff` | Danger Button label. |
| `selected-bg` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Fill of every selected control: segmented item, pill tab, current page, pressed chip, checked checkbox/radio, switch-on, active step. Re-point to brand for a violet-selection panel. |
| `selected-bg-hover` | `#33313b` ← `{bg-inverse-hover}` | `#e2e0e8` | Hover of a selected control. |
| `selected-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Text and icons on selected-bg. |
| `field-bg` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Input, Select, Textarea fill. |
| `field-bg-soft` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Soft (borderless) field fill: search, toolbars. |
| `field-bg-disabled` | `#eceaf0` ← `{bg-disabled}` | `#1c1b21` | Disabled field fill. |
| `field-border` | `#85828f` ← `{border-strong}` | `#85828f` | Field border at rest. 3:1 on bg-surface and bg-raised. |
| `field-border-hover` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Field border on hover. |
| `field-border-focus` | `#6a1ff2` ← `{focus-ring}` | `#b9a0ff` | Field border on focus. |
| `field-border-invalid` | `#b5172f` ← `{danger-text}` | `#ff8a96` | Field border when invalid. |
| `field-text` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Typed value in a field, on field-bg and field-bg-soft. |
| `field-placeholder` | `#686573` ← `{text-muted}` | `#9390a0` | Placeholder on field-bg and field-bg-soft. |
| `field-label` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Field label. |
| `field-hint` | `#686573` ← `{text-muted}` | `#9390a0` | Hint under a field. |
| `card-bg` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Card ground. |
| `card-border` | `#e2e0e8` ← `{border-subtle}` | `#26242d` | Card outline. |
| `card-border-hover` | `#d3d0db` ← `{border-default}` | `#33313b` | Interactive Card outline on hover. |
| `table-header-text` | `#686573` ← `{text-muted}` | `#9390a0` | Column header text on bg-surface and bg-raised. |
| `table-border` | `#e2e0e8` ← `{border-subtle}` | `#26242d` | Row dividers. |
| `table-row-hover` | `#e2e0e8` ← `{bg-hover}` | `#26242d` | Row hover fill. |
| `table-row-selected` | `#ece4ff` ← `{brand-subtle}` | `#261a47` | Selected row fill. |
| `topbar-bg` | `#f5f4f7` ← `{tile-quiet-bg}` | `#151419` | Topbar and TopNav: a floating quiet tile on page-bg. |
| `topbar-border` | `rgba(11,11,13,0)` | `rgba(255,255,255,0)` | Hairline under the Topbar. |
| `menu-bg` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | DropdownMenu, Select list, Popover, CommandPalette ground. |
| `menu-border` | `#e2e0e8` ← `{border-subtle}` | `#26242d` | Menu and popover outline. |
| `menu-item-hover` | `#e2e0e8` ← `{bg-hover}` | `#26242d` | Highlighted menu item. |
| `overlay-surface` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Modal, Drawer and BottomSheet ground. |
| `tooltip-bg` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Tooltip ground. |
| `tooltip-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Tooltip text. |
| `toast-bg` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Toast ground. |
| `toast-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Toast text. |
| `tab-text` | `#686573` ← `{text-muted}` | `#9390a0` | Resting tab label on bg-surface and bg-raised. |
| `tab-text-active` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Selected and hovered tab label. |
| `tab-indicator` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Selected tab underline. |
| `badge-neutral-bg` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Neutral Badge fill. |
| `badge-neutral-text` | `#55535e` ← `{text-secondary}` | `#a5a2b0` | Neutral Badge text. |
| `delta-up-bg` | `#8cf22a` ← `{accent}` | `#8cf22a` | Up-delta badge fill. |
| `delta-up-text` | `#0f2e00` ← `{on-accent}` | `#0f2e00` | Up-delta badge text. |
| `delta-down-bg` | `#6a1ff2` ← `{brand}` | `#7c3fff` | Down-delta badge fill. |
| `delta-down-text` | `#ffffff` ← `{on-brand}` | `#ffffff` | Down-delta badge text. |
| `switch-track-off` | `#85828f` ← `{border-strong}` | `#85828f` | Switch track when off. |
| `switch-thumb` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Switch thumb when off; Slider thumb. |
| `progress-track` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Progress, Slider and Gauge track. |
| `progress-fill` | `#6a1ff2` ← `{brand}` | `#7c3fff` | Progress, Slider and Gauge value. |
| `skeleton-base` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Skeleton ground. |
| `skeleton-shine` | `#e2e0e8` ← `{bg-hover}` | `#26242d` | Skeleton shimmer band. |
| `avatar-bg` | `#ece4ff` ← `{brand-subtle}` | `#261a47` | Initials Avatar ground. |
| `avatar-text` | `#6a1ff2` ← `{brand-text}` | `#b9a0ff` | Initials on avatar-bg. |
| `kbd-bg` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Keyboard-key chip ground. |
| `kbd-text` | `#55535e` ← `{text-secondary}` | `#a5a2b0` | Keyboard-key text on kbd-bg. |
| `code-bg` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | CodeBlock and inline code ground. |
| `code-text` | `#0b0b0d` ← `{text-primary}` | `#f5f4f7` | Code text on code-bg. |
| `scrollbar-thumb` | `#d3d0db` ← `{border-default}` | `#33313b` | Custom scrollbar thumb. |
| `tile-bg` | `#ffffff` ← `{bg-raised}` | `#1c1b21` | Tile ground on bg-canvas. The default container of the bento layout. |
| `tile-quiet-bg` | `#f5f4f7` ← `{bg-surface}` | `#151419` | Quiet tile: secondary tiles and nested wells on bg-canvas. |
| `tile-ink-bg` | `#0b0b0d` ← `{bg-inverse}` | `#f5f4f7` | Ink tile and OrbitGauge disc. |
| `tile-ink-text` | `#ffffff` ← `{text-inverse}` | `#0b0b0d` | Text and icons on tile-ink-bg. |
| `unit-accent` | `#6a1ff2` ← `{brand-text}` | `#b9a0ff` | The tinted unit or currency mark beside a figure (the Diako figure signature), on tile-bg and bg-surface. |
| `disc-bg` | `#eceaf0` ← `{bg-sunken}` | `#0b0b0d` | Icon disc ground inside tiles. |
| `ring-border` | `#d3d0db` ← `{border-default}` | `#33313b` | Hairline ring of RingButton and DateDisc. Decorative: the icon carries the control. |
| `gauge-arc` | `#8cf22a` ← `{lime-500}` | `#6a1ff2` | Value arc on tile-ink-bg (lime on ink in light; violet on the light inverse disc in dark). 3:1 on tile-ink-bg. |
| `gauge-track` | `rgba(255,255,255,0.16)` | `rgba(11,11,13,0.12)` | Track and tick ring on tile-ink-bg. |
| `page-bg` | `#eceaf0` ← `{bg-canvas}` | `#0b0b0d` | Ground of the app shell. Tiles, cards and the topbar float on it; soft (bg-sunken) controls never sit directly on it. |

## Typography

Families: `font-sans` = `Urbanist, Vazirmatn, system-ui, sans-serif`, `font-fa` = `Vazirmatn, Urbanist, system-ui, sans-serif`, `font-mono` = `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

| Style | Family | Size / line | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| `display-xl` | sans | 72px / 76px | 500 | -0.03em | The one hero figure of a dashboard (chart headline value). |
| `display-lg` | sans | 56px / 60px | 500 | -0.03em | Hero numbers on summary pages. |
| `display-md` | sans | 40px / 46px | 500 | -0.02em | Large section figures, empty-state headlines. |
| `h1` | sans | 32px / 40px | 500 | -0.02em | Page title in PageHeader. |
| `h2` | sans | 24px / 32px | 500 | -0.01em | Section title, modal title. |
| `h3` | sans | 20px / 28px | 600 | 0 | Card title, drawer title. |
| `h4` | sans | 16px / 24px | 600 | 0 | Sub-section and list group title. |
| `body-lg` | sans | 16px / 26px | 400 | 0 | Lead paragraph, PageHeader description. |
| `body` | sans | 14px / 22px | 400 | 0 | Default UI text: table cells, descriptions, menu items. |
| `body-sm` | sans | 13px / 20px | 400 | 0 | Dense tables, helper text, sidebar footers. |
| `caption` | sans | 12px / 16px | 400 | 0 | Hints, timestamps, axis labels, badges. |
| `overline` | sans | 11px / 16px | 600 | 0.06em | Sidebar section labels and column group labels; uppercase in Latin, plain in Persian. |
| `table-header` | sans | 13px / 20px | 500 | 0 | Column headers. |
| `label-lg` | sans | 15px / 20px | 500 | 0 | Large button and tab labels. |
| `label` | sans | 14px / 20px | 500 | 0 | Button, nav item, tab, field label. |
| `label-sm` | sans | 12px / 16px | 500 | 0 | Small button, chip, badge. |
| `stat` | sans | 28px / 32px | 500 | -0.02em | KPI value in StatCard. |
| `stat-sm` | sans | 20px / 24px | 500 | -0.01em | Compact KPI, table totals, tooltip value. |
| `fa-h1` | fa | 30px / 46px | 600 | 0 | Page title under dir=rtl / lang=fa. Zero tracking. |
| `fa-body` | fa | 14px / 24px | 400 | 0 | Body copy under dir=rtl / lang=fa: taller line for Persian script. |
| `fa-label` | fa | 14px / 22px | 500 | 0 | Buttons, nav items and labels under dir=rtl / lang=fa. |
| `fa-display` | fa | 64px / 84px | 600 | 0 | Hero figure under lang=fa. |
| `fa-h2` | fa | 22px / 36px | 600 | 0 | Section title under lang=fa. |
| `fa-h3` | fa | 18px / 30px | 600 | 0 | Card title under lang=fa. |
| `fa-caption` | fa | 12px / 20px | 400 | 0 | Hints and timestamps under lang=fa. |
| `code` | mono | 13px / 20px | 400 | 0 | IDs, hashes, keyboard shortcuts, machine names. |
| `kbd` | mono | 11px / 18px | 500 | 0 | Keyboard-key chips. |

## Spacing

| Token | Value | Usage |
|---|---|---|
| `space-px` | `1px` | Hairline offsets. |
| `space-0-5` | `2px` | Icon-to-dot nudges, focus offset. |
| `space-1` | `4px` | Gap inside badges; base grid unit. |
| `space-1-5` | `6px` | Menu padding, small button icon gap. |
| `space-2` | `8px` | Icon-to-label gap, chip gap, compact stacks. |
| `space-3` | `12px` | Nav item padding, table cell padding, form row gap. |
| `space-4` | `16px` | Button inline padding, card gap in grids (compact), field stack gap. |
| `space-5` | `20px` | Sidebar inline padding, modal body gap. |
| `space-6` | `24px` | Card padding, grid gutter, toolbar gap. |
| `space-8` | `32px` | Section gap inside a page; page gutter on tablet. |
| `space-10` | `40px` | Page gutter on desktop (content inline padding). |
| `space-12` | `48px` | Gap between major page sections. |
| `space-16` | `64px` | Empty-state and hero block padding. |
| `space-20` | `80px` | Top-level vertical rhythm on marketing-like summary pages. |
| `pad-control-x` | `20px` | ROLE. Inline padding of a medium Button. |
| `pad-control-x-sm` | `12px` | ROLE. Inline padding of a small Button. |
| `pad-control-x-lg` | `24px` | ROLE. Inline padding of a large Button. |
| `pad-field-x` | `16px` | ROLE. Inline padding of fields. |
| `pad-cell-x` | `12px` | ROLE. Inline padding of table cells. |
| `pad-card` | `24px` | ROLE. Card padding. |
| `pad-card-compact` | `16px` | ROLE. Compact Card, KanbanCard, list-card padding. |
| `pad-overlay` | `24px` | ROLE. Modal, Drawer, BottomSheet padding. |
| `pad-menu` | `6px` | ROLE. Menu and popover-list padding. |
| `pad-page-x` | `40px` | ROLE. Page gutter (content and Topbar inline padding) on desktop. |
| `pad-page-y` | `32px` | ROLE. Content block padding. |
| `gap-section` | `32px` | ROLE. Gap between page sections. |
| `gap-grid` | `24px` | ROLE. Gutter of card grids. |
| `gap-stack` | `16px` | ROLE. Gap between stacked blocks inside a card or form. |
| `gap-inline` | `8px` | ROLE. Gap between an icon and its label, or sibling buttons. |
| `gap-bento` | `12px` | ROLE. Gap between bento tiles: tight, so tiles read as one surface. |
| `pad-tile` | `20px` | ROLE. Tile padding. |

## Radius

| Token | Value | Usage |
|---|---|---|
| `radius-none` | `0px` | Full-bleed panels, table cells. |
| `radius-xs` | `4px` | Checkbox, chart tooltip corners, code chips. |
| `radius-sm` | `8px` | Menu items, tooltips, small thumbnails. |
| `radius-md` | `12px` | Textarea, alerts, inner cards, dropdown menus. |
| `radius-lg` | `16px` | Cards, toasts, popovers. |
| `radius-xl` | `24px` | Modal, drawer inner corner, app shell panel. |
| `radius-full` | `9999px` | Circles and pills that are always round whatever the panel: discs, rings, dots, switch track, progress track, Toast. |
| `radius-control` | `9999px` | ROLE. Buttons, nav items, tabs pills, chips, segmented items, pagination. Set to 8px for a squarer panel. |
| `radius-field` | `9999px` | ROLE. Input, Select, Combobox, NumberInput, search. |
| `radius-field-area` | `16px` | ROLE. Textarea, TagInput, FileUpload dropzone, OTP cells. |
| `radius-badge` | `9999px` | ROLE. Badge, status disc, count. |
| `radius-avatar` | `9999px` | ROLE. Avatar. |
| `radius-check` | `6px` | ROLE. Small square-ish shapes: Checkbox box, Kbd key cap, inline code, and the focus outline of Link and rating stars. |
| `radius-item` | `10px` | ROLE. Menu item, tree row, and the rounded hover band of table and list rows. |
| `radius-tooltip` | `10px` | ROLE. Tooltip. |
| `radius-popover` | `16px` | ROLE. Every floating panel and inline message: DropdownMenu, Select list, Popover, HoverCard, Coachmark, NotificationPanel, DatePicker, chart tooltip, Alert, inset Banner, KanbanCard. |
| `radius-card` | `24px` | ROLE. Cards and card-like containers: Card, ChoiceCard, CodeBlock, card List, card Accordion, Comment composer, file rows. |
| `radius-overlay` | `28px` | ROLE. Modal, ConfirmDialog, Drawer (all corners; it floats gap-bento from the edge), BottomSheet top corners, CommandPalette, AuthCard, inset shell panel. |
| `radius-tile` | `28px` | ROLE. Bento tiles, hero band, NotchCard. The large soft corner that defines the signature look. |
| `radius-tile-inner` | `20px` | ROLE. A tile nested inside a tile (radius-tile minus the gap). |

## Size

| Token | Value | Usage |
|---|---|---|
| `control-sm` | `32px` | Height of small buttons, chips, compact inputs, pagination items. |
| `control-md` | `40px` | Default height of buttons, inputs, selects, nav items. |
| `control-lg` | `48px` | Large buttons and inputs (auth, hero actions). |
| `icon-sm` | `16px` | Icons in small controls, badges, table sort. |
| `icon-md` | `20px` | Default icon size in buttons, nav items, inputs. |
| `icon-lg` | `24px` | Icons in empty states, alerts, page-level actions. |
| `sidebar-width` | `264px` | Expanded sidebar. |
| `sidebar-width-collapsed` | `72px` | Icon-only sidebar rail. |
| `topbar-height` | `64px` | Topbar. |
| `content-max` | `1440px` | Max width of page content inside the shell. |
| `row-height` | `56px` | Default table row. Compact 44px, relaxed 64px. |
| `modal-width` | `480px` | Default dialog width. Small 400px, large 640px. |
| `drawer-width` | `420px` | Default drawer width. |
| `icon-xl` | `32px` | Feature icons in onboarding and error pages. |
| `touch-min` | `44px` | Minimum touch target on mobile (BottomNav, sheet actions). |
| `avatar-xs` | `24px` | Avatar xs. |
| `avatar-sm` | `32px` | Avatar sm. |
| `avatar-md` | `40px` | Avatar md. |
| `avatar-lg` | `56px` | Avatar lg. |
| `avatar-xl` | `80px` | Profile header avatar. |
| `badge-height` | `22px` | Badge md. Small is 18px. |
| `check-size` | `20px` | Checkbox and Radio box. |
| `switch-width` | `40px` | Switch track width. |
| `switch-height` | `24px` | Switch track height. |
| `menu-item-height` | `36px` | Menu, list-option and tree row height. |
| `nav-item-height` | `40px` | Sidebar nav item. |
| `tab-height` | `44px` | Underline tab hit area. |
| `topnav-height` | `72px` | TopNav (horizontal main navigation). |
| `bottomnav-height` | `64px` | Mobile BottomNav. |
| `progress-height` | `6px` | Progress and Slider track. |
| `calendar-day` | `36px` | DatePicker day cell. |
| `otp-cell` | `48px` | OTP input cell. |
| `popover-width` | `320px` | Default Popover and NotificationPanel-in-popover width. |
| `palette-width` | `560px` | CommandPalette width. |
| `auth-width` | `400px` | AuthCard width. |
| `sheet-max` | `640px` | BottomSheet max width. |
| `tile-row` | `132px` | Bento row unit (grid-auto-rows minimum). |
| `disc-md` | `36px` | Icon disc in a tile head. |
| `disc-lg` | `48px` | RingButton, rail button. |
| `datedisc` | `88px` | DateDisc diameter. |
| `gauge` | `168px` | OrbitGauge diameter. |
| `rate-disc` | `44px` | ScaleRating disc. |

## Breakpoints

| Token | Value | Usage |
|---|---|---|
| `bp-sm` | `640px` | Phones: below this everything is one column, BottomNav carries the top-level destinations and Drawer and Modal go full width. |
| `bp-md` | `768px` | Tablet: two-column grids, page gutter space-8. |
| `bp-lg` | `1024px` | The Sidebar docks at and above this width; below it the Sidebar opens as a Drawer from inline-start. |
| `bp-xl` | `1280px` | Sidebar expanded by default; page gutter space-10. |
| `bp-2xl` | `1536px` | Content caps at content-max. |

## Border width

| Token | Value | Usage |
|---|---|---|
| `border-hairline` | `1px` | Every divider, card outline and control border. |
| `border-thick` | `2px` | Active tab underline, focus ring stroke, chart focus line. |
| `focus-width` | `2px` | Focus ring stroke. |
| `focus-offset` | `2px` | Gap between element and focus ring. |
| `border-dashed` | `1.5px` | Dashed dropzone and placeholder outlines. |

## Z-index

| Token | Value | Usage |
|---|---|---|
| `z-base` | `0` | Page content. |
| `z-sticky` | `100` | Sticky table header, sticky toolbar. |
| `z-sidebar` | `200` | Sidebar and topbar. |
| `z-dropdown` | `300` | Dropdown menu, select, popover. |
| `z-overlay` | `400` | Scrim. |
| `z-modal` | `500` | Modal, drawer. |
| `z-toast` | `600` | Toasts. |
| `z-tooltip` | `700` | Tooltip. |

## Opacity

| Token | Value | Usage |
|---|---|---|
| `opacity-disabled` | `0.5` | Disabled controls (with text-disabled where text must stay legible). |
| `opacity-muted` | `0.72` | De-emphasised icons next to primary text. |
| `opacity-loading` | `0.6` | Content under a loading spinner. |
| `opacity-chart-range` | `0.55` | Bars inside the selected chart range. |
| `opacity-ghost` | `0.4` | Dragged-item ghost, out-of-month calendar days. |

## Duration

| Token | Value | Usage |
|---|---|---|
| `duration-fast` | `140ms` | Hover and focus colour changes. |
| `duration-base` | `220ms` | Menus, tooltips, tabs indicator, switch. |
| `duration-slow` | `360ms` | Modal, drawer, sidebar collapse. |
| `duration-slower` | `600ms` | Chart draw-in, page-enter stagger, number count-up. |
| `duration-micro` | `100ms` | Micro-interactions that answer a pointer: icon nudge, disc slide, press. |
| `stagger-step` | `40ms` | Delay between siblings in a staggered entrance (tiles, cards, list rows). Cap: 12 items. |
| `stagger-dense` | `12ms` | Delay between marks in a dense entrance (DotMatrix dots, WaveBars bars). Cap: 60 marks. |

## Easing

| Token | Value | Usage |
|---|---|---|
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default for state changes. GSAP: power2.out. |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Elements entering: menus, modals, toasts. GSAP: power3.out. |
| `ease-exit` | `cubic-bezier(0.3, 0, 1, 1)` | Elements leaving. GSAP: power2.in. |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Small overshoot: switch thumb, badge pop, magnetic release. GSAP: back.out(1.7). |
| `ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Signature entrance and sliding indicators: fast start, long soft landing. GSAP: expo.out. |

## Travel (motion distance)

| Token | Value | Usage |
|---|---|---|
| `travel-xs` | `2px` | Icon nudge on hover. |
| `travel-sm` | `4px` | Arrow-disc slide, tile lift, tooltip shift. |
| `travel-md` | `8px` | Menu and popover entrance. |
| `travel-lg` | `16px` | Tile and card entrance on page load. |

## Scale (motion)

| Token | Value | Usage |
|---|---|---|
| `scale-press` | `0.97` | Pressed controls. |
| `scale-hover` | `1.04` | Hovered discs and rating buttons. |
| `scale-pop` | `1.18` | Peak of a pop (badge count, check mark, like). |

## Font weight

| Token | Value | Usage |
|---|---|---|
| `weight-regular` | `400` | Body copy. |
| `weight-medium` | `500` | Labels, buttons, headings, display. |
| `weight-semibold` | `600` | Card titles, emphasis, Persian headings. |
| `weight-bold` | `700` | Reserved: numerals in dense tables only. |

## Tracking

| Token | Value | Usage |
|---|---|---|
| `tracking-display` | `-0.03em` | display-xl, display-lg. Latin only. |
| `tracking-heading` | `-0.02em` | h1, stat, display-md. Latin only. |
| `tracking-tight` | `-0.01em` | h2, stat-sm. Latin only. |
| `tracking-normal` | `0em` | Body; ALL Persian text. |
| `tracking-caps` | `0.06em` | overline, section labels. Latin only. |

## Shadow

`shadow-focus` is not stored: it is composed from `focus-ring`, `focus-gap`, `focus-width` and `focus-offset` (see `tokens.vars.css`).

| Token | Light | Dark | Usage |
|---|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(11,11,13,0.06)` | `0 1px 2px rgba(0,0,0,0.5)` | Resting raised control (switch thumb, segmented thumb). |
| `shadow-sm` | `0 2px 6px rgba(11,11,13,0.06), 0 1px 2px rgba(11,11,13,0.04)` | `0 2px 6px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.4)` | Hovered interactive card, sticky table header. |
| `shadow-md` | `0 8px 24px rgba(11,11,13,0.08), 0 2px 6px rgba(11,11,13,0.04)` | `0 8px 24px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.4)` | Elevated card, chart tooltip, floating marker. |
| `shadow-lg` | `0 16px 40px rgba(11,11,13,0.12), 0 4px 12px rgba(11,11,13,0.05)` | `0 16px 40px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.45)` | Dropdown menu, popover, toast. |
| `shadow-xl` | `0 32px 72px rgba(11,11,13,0.18), 0 8px 24px rgba(11,11,13,0.06)` | `0 32px 72px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)` | Modal and drawer. |
| `shadow-brand` | `0 8px 24px rgba(106,31,242,0.28)` | `0 8px 24px rgba(124,63,255,0.4)` | Glow under a brand button or a violet chart marker. One per view. |
| `shadow-card` | `none` | `none` | ROLE. Card at rest. Set to shadow-sm values for a shadowed-card panel. |
| `shadow-card-hover` | `0 2px 6px rgba(11,11,13,0.06), 0 1px 2px rgba(11,11,13,0.04)` | `0 2px 6px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.4)` | ROLE. Interactive Card on hover. |
| `shadow-popover` | `0 16px 40px rgba(11,11,13,0.12), 0 4px 12px rgba(11,11,13,0.05)` | `0 16px 40px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.45)` | ROLE. Menu, Popover, DatePicker, Toast, HoverCard. |
| `shadow-overlay` | `0 32px 72px rgba(11,11,13,0.18), 0 8px 24px rgba(11,11,13,0.06)` | `0 32px 72px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)` | ROLE. Modal, Drawer, BottomSheet, CommandPalette. |
| `shadow-thumb` | `0 1px 3px rgba(11,11,13,0.2), 0 0 0 1px rgba(11,11,13,0.06)` | `0 1px 3px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)` | Slider thumb and drag handles. |

## Utility naming map (naming-map.md)

| Token (CSS variable) | Utility colour name |
|---|---|
| `bg-canvas` | `canvas` |
| `bg-surface` | `surface` |
| `bg-raised` | `raised` |
| `bg-sunken` | `sunken` |
| `bg-hover` | `hover` |
| `bg-inverse` | `inverse` |
| `bg-inverse-hover` | `inverse-hover` |
| `bg-overlay` | `overlay` |
| `text-primary` | `primary` |
| `text-secondary` | `secondary` |
| `text-muted` | `muted` |
| `text-disabled` | `disabled` |
| `text-inverse` | `on-inverse` |
| `border-subtle` | `subtle` |
| `border-default` | `default` |
| `border-strong` | `strong` |
| `brand-text` | `brand-ink` |
| `accent-text` | `accent-ink` |
| `success-text` | `success-ink` |
| `warning-text` | `warning-ink` |
| `danger-text` | `danger-ink` |
| `info-text` | `info-ink` |
| `sidebar-bg` | `sidebar` |
| `sidebar-border` | `sidebar-line` |
| `sidebar-text` | `on-sidebar` |
| `sidebar-item-active-text` | `on-sidebar-item-active` |
| `bg-disabled` | `disabled-fill` |
| `button-primary-bg` | `button-primary` |
| `button-primary-bg-hover` | `button-primary-hover` |
| `button-primary-text` | `on-button-primary` |
| `button-brand-bg` | `button-brand` |
| `button-brand-bg-hover` | `button-brand-hover` |
| `button-brand-bg-pressed` | `button-brand-pressed` |
| `button-brand-text` | `on-button-brand` |
| `button-secondary-bg` | `button-secondary` |
| `button-secondary-border` | `button-secondary-line` |
| `button-secondary-text` | `on-button-secondary` |
| `button-soft-bg` | `button-soft` |
| `button-danger-bg` | `button-danger` |
| `button-danger-bg-hover` | `button-danger-hover` |
| `button-danger-text` | `on-button-danger` |
| `selected-bg` | `selected` |
| `selected-bg-hover` | `selected-hover` |
| `selected-text` | `on-selected` |
| `field-bg` | `field` |
| `field-bg-soft` | `field-soft` |
| `field-bg-disabled` | `field-disabled` |
| `field-border` | `field-line` |
| `field-border-hover` | `field-line-hover` |
| `field-border-focus` | `field-line-focus` |
| `field-border-invalid` | `field-line-invalid` |
| `field-text` | `on-field` |
| `card-bg` | `card` |
| `card-border` | `card-line` |
| `card-border-hover` | `card-line-hover` |
| `table-header-text` | `table-header-ink` |
| `table-border` | `table-line` |
| `topbar-bg` | `topbar` |
| `topbar-border` | `topbar-line` |
| `menu-bg` | `menu` |
| `menu-border` | `menu-line` |
| `tooltip-bg` | `tooltip` |
| `tooltip-text` | `on-tooltip` |
| `toast-bg` | `toast` |
| `toast-text` | `on-toast` |
| `tab-text` | `tab-ink` |
| `tab-text-active` | `tab-ink-active` |
| `badge-neutral-bg` | `badge-neutral` |
| `badge-neutral-text` | `on-badge-neutral` |
| `delta-up-bg` | `delta-up` |
| `delta-up-text` | `on-delta-up` |
| `delta-down-bg` | `delta-down` |
| `delta-down-text` | `on-delta-down` |
| `avatar-bg` | `avatar` |
| `avatar-text` | `on-avatar` |
| `kbd-bg` | `kbd` |
| `kbd-text` | `on-kbd` |
| `code-bg` | `code` |
| `code-text` | `on-code` |
| `tile-bg` | `tile` |
| `tile-quiet-bg` | `tile-quiet` |
| `tile-ink-bg` | `tile-ink` |
| `tile-ink-text` | `on-tile-ink` |
| `disc-bg` | `disc` |
| `ring-border` | `ring-line` |
| `page-bg` | `page` |

---

# Part 5 — Components (112)

## Signature

### BentoGrid

The signature page layout: soft, borderless tiles of different sizes packed on `page-bg` with the tight `gap-bento` between them, so the dashboard reads as one sculpted surface.

**When to use.** The default layout of every dashboard and overview page. Use it instead of a uniform card grid: let the most important number take a tall or wide tile, and give small facts small tiles.

**Anatomy.** `.hl-bento` (12 columns, `grid-auto-flow: dense`, rows of `tile-row`) > `.hl-tile.hl-b-{2|3|4|5|6|7|8|9|12}` (+ `.hl-b-r2|r3` for row span). Add `data-reveal` and a `--i` index per tile for the staggered entrance.

**Variants and sizes.** Composition rules: one ink tile and at most one colour tile (brand or accent) per view; mix at least three tile sizes; a round element (OrbitGauge, RingButton) may sit in a transparent tile to break the grid.

**States.** Entrance: tiles rise `travel-lg` and fade, staggered by `stagger-step` (max 12). Below `bp-lg` every tile spans 6, below `bp-sm` 12.

**Tokens.** `gap-bento`, `radius-tile`, `tile-row`, `bg-canvas`, `tile-bg`, `stagger-step`, `ease-expo`

**Direction (LTR / RTL).** Tiles flow from inline-start; `dense` packing keeps DOM order as reading order on small screens.

**Accessibility.** DOM order is the reading order; every tile with a purpose has a heading or `aria-label`; decorative tiles are `aria-hidden`.

**Don't.** No borders or shadows on tiles. Never more than 12 tiles above the fold. Don't make every tile the same size: that is a card grid, not a bento.

**React API.** `BentoGrid`, `BentoItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/BentoGrid/preview.html`

### Tile

The bento container: a borderless block with a 28px corner, in white, quiet, ink, violet or lime.

**When to use.** Every block inside a BentoGrid. Card remains for boxed content inside pages and dialogs; Tile is for the dashboard surface.

**Anatomy.** `.hl-tile` (`--quiet|ink|brand|accent|ghost`, `--center`, `--interactive`) > `.hl-tile__head` (`.hl-icon-disc`, `.hl-pill-select`), `.hl-tile__title`, `.hl-tile__label`, `.hl-tile__grow`, `.hl-tile__foot`; `.hl-tile--split` stacks two inner tiles that share one outer shape

**Variants and sizes.** Tones: default (`tile-bg`), quiet, ink, brand, accent, ghost (dashed add-tile). Split: two stacked sub-tiles with `radius-tile-inner` between them and `radius-tile` outside.

**States.** `--interactive`: lifts `travel-sm` on hover, settles to 0.99 on press, `shadow-focus` on focus. Static tiles never move.

**Tokens.** `tile-bg`, `tile-quiet-bg`, `tile-ink-bg`, `tile-ink-text`, `brand`, `accent`, `radius-tile`, `radius-tile-inner`, `pad-tile`, `disc-bg`

**Direction (LTR / RTL).** Head: icon disc at inline-start, control at inline-end.

**Accessibility.** An interactive tile is one `<a>` or `<button>`; coloured tiles keep 4.5:1 text (`on-brand`, `on-accent`, `tile-ink-text`).

**Don't.** Don't nest a Tile in a Tile except through `--split`. Don't add a border to make it "pop": change its tone or size.

**React API.** `Tile`, `TileHead`, `SplitTile` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Tile/preview.html`

### StatTile

A figure in a tile, with the Diako figure signature: the unit or symbol is tinted and the number stays ink.

**When to use.** KPIs inside a BentoGrid. It replaces StatCard on bento pages.

**Anatomy.** Tile > head (icon disc + period `.hl-pill-select`), `.hl-tile__label`, `.hl-figure` (`--lg|xl`) > `.hl-figure__unit` + value (+ `.hl-figure__unit--sm` secondary unit), foot (delta Badge or Link)

**Variants and sizes.** Unit before (currency, #) or after (%, min, days) the value; sizes 28 / 40 / 56. On ink tiles the unit takes `gauge-arc`.

**States.** Value counts up once when it first enters the viewport (`duration-slower`); the delta badge pops after it. Period change cross-fades the value (`duration-fast` out, `duration-base` in).

**Tokens.** `unit-accent`, type `stat` / `display-md` / `display-lg`, `disc-bg`, `ring-border`, `delta-up-bg`, `delta-down-bg`

**Direction (LTR / RTL).** In Persian the unit follows the number as a word («دقیقه», «تومان»); digits are Persian; no tracking.

**Accessibility.** The figure is read as one phrase (`aria-label="1,395 authorized runs"`); the tint is decorative.

**Don't.** Tint only the unit, never the digits. One figure per tile.

**React API.** `StatTile`, `Figure` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/StatTile/preview.html`

### HeroBand

The opening band of a dashboard: today's date in a disc, the one thing to do next, and a large command prompt set in display type.

**When to use.** Top of the home dashboard only, above the BentoGrid. Other pages use PageHeader.

**Anatomy.** `.hl-hero` > `.hl-hero__start` (DateDisc, vertical Divider, CtaButton, RingButton) + `label.hl-hero__ask` (`.hl-hero__lines` > `.hl-hero__title` + `input.hl-hero__prompt`, shortcut Kbd)

**Variants and sizes.** With or without the prompt; the prompt is a real input that opens the CommandPalette on focus or ⌘K.

**States.** The greeting types in once per session (24ms per character) and the band rises `travel-lg` before the tiles; the prompt then uses the native caret in `brand` (`caret-color`), with no animated caret. The CTA disc slides on hover.

**Tokens.** `radius-tile`, `bg-surface`, type `display-md` (Persian `fa-h1` scale), `text-muted` placeholder, `brand` caret, `pad-page-x`

**Direction (LTR / RTL).** Date and CTA at inline-start, prompt at inline-end; Persian date uses the Jalali calendar.

**Accessibility.** The greeting is the page `<h1>`; the prompt has a label; the typing effect is skipped under reduced motion and never delays focus.

**Don't.** One CTA only. No decorative emoji or illustration. Don't repeat the page title elsewhere.

**React API.** `HeroBand` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/HeroBand/preview.html`

### DateDisc

The day number in a hairline ring with the weekday and month beside it.

**When to use.** HeroBand, calendar headers, schedule tiles, the head of a daily report.

**Anatomy.** `.hl-datedisc` (`--sm`) > `.hl-datedisc__num` + `.hl-datedisc__text` (weekday + `<span>` month)

**Variants and sizes.** 88px (default) · 56px.

**States.** At midnight the number cross-fades: the old one moves up `travel-sm` and fades, the new one rises in (`duration-base`).

**Tokens.** `datedisc`, `ring-border`, type `stat`, `text-muted`

**Direction (LTR / RTL).** Disc at inline-start. Persian uses Jalali day and month with Persian digits.

**Accessibility.** Wrap in `<time datetime>`; the full date is visually hidden text inside it (`aria-label` is not allowed on `<time>`).

**Don't.** Not a button: to open a calendar, pair it with a RingButton.

**React API.** `DateDisc` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DateDisc/preview.html`

### RingButton

A circular icon button drawn as a hairline ring, the round counterpart of IconButton.

**When to use.** Floating and standalone actions on tiles and in the HeroBand: add, open, notifications, voice. Inside toolbars and table rows keep IconButton.

**Anatomy.** `button.hl-ring-btn` (`--solid|ink`, `--sm|lg`, `data-mi="turn|tilt|ring"`) > icon (+ `.hl-btn__dot`)

**Variants and sizes.** Ring (default) · solid (white disc on canvas) · ink · sizes 36 / 48 / 64.

**States.** Hover: ring darkens and the icon performs its micro-interaction: `turn` (plus rotates 90°), `tilt` (arrow moves `travel-xs` along its direction), `ring` (bell swings once). Press: `scale-press`. Focus: `shadow-focus`.

**Tokens.** `disc-lg`, `disc-md`, `ring-border`, `tile-bg`, `bg-inverse`, `duration-base`, `ease-expo`

**Direction (LTR / RTL).** `tilt` multiplies its x-offset by `--hl-dir`, so the arrow leans toward inline-end in both directions.

**Accessibility.** `aria-label` required; 48px default meets touch size; the ring is decorative, the icon is 3:1.

**Don't.** Pick the micro-interaction by icon meaning, never at random. One per button.

**React API.** `RingButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/RingButton/preview.html`

### CtaButton

The signature call to action: a pill with its arrow in a contrasting disc that slides forward on hover.

**When to use.** The one forward-moving action of a view: "Review requests", "Continue", "See plans". Ordinary commands stay Buttons.

**Anatomy.** `button.hl-cta` (`--brand|accent`, `--md`) > label + `.hl-cta__disc` > arrow icon (`.hl-icon--flip`)

**Variants and sizes.** Ink (default) · brand · accent (on ink or brand tiles) · sizes 40 / 48.

**States.** Hover: the disc slides `travel-sm` toward inline-end (`duration-base`, `ease-expo`). Press: whole pill scales to `scale-press` (`duration-micro`). Optional GSAP magnetic pull, max 6px, `pointer: fine` only.

**Tokens.** `button-primary-bg`, `button-primary-text`, `button-brand-bg`, `accent`, `on-accent`, `radius-control`, `control-lg`, `travel-sm`

**Direction (LTR / RTL).** The disc sits at inline-end and the slide is multiplied by `--hl-dir`; the arrow mirrors.

**Accessibility.** A real `<button>` or `<a>`; the arrow is decorative.

**Don't.** One per view. Never two CtaButtons side by side.

**React API.** `CtaButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/CtaButton/preview.html`

### FloatingRail

A pill-shaped dock of round buttons that floats beside or under content.

**When to use.** Quick actions beside a bento (add, share, filter), a view switcher under a chart, a compact tool palette.

**Anatomy.** `.hl-rail` (`--row`) > `.hl-rail__btn` (`aria-pressed` / `aria-current`), `.hl-rail__sep`, `.hl-rail__grow`

**Variants and sizes.** Vertical (default) · horizontal. May hold a RingButton at one end as the primary action.

**States.** Button: rest, hover (`bg-hover`), pressed (scale), selected (`selected-bg`). The selected disc glides between buttons (shared-layout move, `duration-slow`, `ease-expo`).

**Tokens.** `tile-bg`, `selected-bg`, `selected-text`, `bg-hover`, `radius-full`

**Direction (LTR / RTL).** A vertical rail sits at the inline-start edge of the grid; a horizontal rail's order mirrors.

**Accessibility.** `role="toolbar"` with `aria-label`; arrow keys move focus; every button is labelled and has a Tooltip.

**Don't.** Max six buttons. Not a replacement for the Sidebar.

**React API.** `FloatingRail`, `RailButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/FloatingRail/preview.html`

### SlideToggle

A segmented control whose ink thumb slides between options instead of jumping.

**When to use.** Switching a period or mode where the change should feel physical: Day / Week / Month, Monthly / Yearly, List / Board.

**Anatomy.** `.hl-slide` (`--_n` = option count) > `button[aria-pressed]`…; the thumb is `::before`, moved by `--_i` (set from `:has()` in CSS or from React)

**Variants and sizes.** 2–5 equal-width options.

**States.** Thumb travels with `duration-slow` + `ease-expo`; labels cross-fade colour over `duration-base`. Press: no scale (the thumb is the feedback).

**Tokens.** `selected-bg`, `selected-text`, `bg-sunken`, `radius-control`, `control-sm`

**Direction (LTR / RTL).** The thumb's translate is multiplied by `--hl-dir`, so option 1 is at inline-start in both directions.

**Accessibility.** `role="radiogroup"` + `radio`; arrow keys follow direction; the thumb is decorative.

**Don't.** Options must be short and of similar length. More than five: Select.

**React API.** `SlideToggle` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/SlideToggle/preview.html`

### DashPager

Dots where the current one stretches into a dash.

**When to use.** Paging small carousels inside a tile: insights, tips, onboarding slides.

**Anatomy.** `.hl-dash-pager` > `button[aria-current]`…

**Variants and sizes.** 3–6 positions; inherits `currentColor` on ink tiles.

**States.** The dash grows by `scaleX` (0.32 → 1) with `duration-base` + `ease-expo`: no layout change.

**Tokens.** `border-strong`, `text-primary`, `radius-full`

**Direction (LTR / RTL).** Order mirrors.

**Accessibility.** Buttons labelled "Slide n"; `aria-current="true"` on the active one; the carousel also has prev/next for keyboard.

**Don't.** Decorative-only pagers must be `aria-hidden` and non-focusable.

**React API.** `DashPager` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DashPager/preview.html`

### OrbitGauge

A solid ink disc with a tick ring and a single arc: one percentage, shown as an object rather than a chart.

**When to use.** One headline ratio per dashboard: coverage, growth, completion. Place it in a transparent tile so the circle breaks the grid.

**Anatomy.** `.hl-orbit` (`--_v` 0–100, `--sm`) > svg (`.o-ticks`, `.o-track`, `.o-value`, all `pathLength="100"`) + `.hl-orbit__text` (`b` value + label)

**Variants and sizes.** 168px · 112px.

**States.** The arc draws from 0 on first view (`duration-slower`, `ease-expo`) while the value counts up; on data change it eases to the new length.

**Tokens.** `tile-ink-bg`, `tile-ink-text`, `gauge-arc`, `gauge-track`, `gauge`

**Direction (LTR / RTL).** Starts at 12 o'clock, clockwise, in both directions; the value uses locale digits.

**Accessibility.** `role="img"` with value and label, or `role="meter"`. The arc is 3:1 on the disc in both themes.

**Don't.** One per view. Not for comparing several values (RingStack).

**React API.** `OrbitGauge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/OrbitGauge/preview.html`

### DotMatrix

A count shown as a field of dots: filled, current and remaining.

**When to use.** Small whole numbers people can feel: days left in a cycle, seats used, steps done, licences.

**Anatomy.** `.hl-dots-grid` (`--_cols`, `--ink`, `data-reveal`) > `i` (`data-on`, `data-now`, `--i`)

**Variants and sizes.** Any column count; violet (default) or ink fill; the current unit is lime with an ink ring.

**States.** First view: dots scale in one after another, staggered by `stagger-dense`, capped at 60 dots.

**Tokens.** `chart-1`, `chart-2`, `chart-bar-muted`, `accent`, `gauge-arc`, `gauge-track`

**Direction (LTR / RTL).** Fills from inline-start, row by row.

**Accessibility.** `role="img"` with "12 of 30"; always paired with the number as text.

**Don't.** Above ~100 units use Progress. Never the only place the number appears.

**React API.** `DotMatrix` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DotMatrix/preview.html`

### RingStack

Three concentric rings that compare up to three ratios at once, with a value legend.

**When to use.** Related completion rates: protected / compliant / patched; goals by team.

**Anatomy.** `.hl-ringstack` > svg (track + `.r-1|r-2|r-3` circles with `--_v`) + `.hl-ringstack__center`; `.hl-viz-legend--stack` beside it

**Variants and sizes.** 2 or 3 rings.

**States.** Rings draw outward-in with a 120ms offset each; hovering a legend row dims the other rings to 40% opacity.

**Tokens.** `chart-1`, `chart-2`, `chart-5`, `progress-track`

**Direction (LTR / RTL).** Clockwise from 12 o'clock in both directions; the legend mirrors.

**Accessibility.** `role="img"` with all three values; the legend carries the same values as text.

**Don't.** More than three series: use BarChart.

**React API.** `RingStack` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/RingStack/preview.html`

### WaveBars

A row of thin rounded bars centred on a midline, like a waveform, with the focus period highlighted.

**When to use.** Rhythm of activity inside a tile, where the shape matters more than exact values: daily requests, sessions, sign-ins.

**Anatomy.** `.hl-wave[data-reveal]` > `i` (`--_h` height %, `--i` index, `data-on`, `data-ink`)

**Variants and sizes.** 12–32 bars; violet highlight on default tiles, lime on ink tiles.

**States.** First view: bars grow from the midline (`scaleY`), staggered by `stagger-dense`, capped at 60. Hover changes a bar's colour to `chart-1` (no scaling) and a tooltip gives its value.

**Tokens.** `chart-1`, `chart-2`, `chart-bar-muted`, `gauge-arc`, `gauge-track`, `radius-full`

**Direction (LTR / RTL).** Always LTR (time).

**Accessibility.** `role="img"` with a summary; the related figure is text beside it.

**Don't.** Not for precise comparison (BarChart). Don't label every bar.

**React API.** `WaveBars` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/WaveBars/preview.html`

### MilestoneTrack

Flags on stems along a ruler: a few dated milestones, the current one in violet, the next one outlined.

**When to use.** Releases, audit dates, contract renewals, project phases: 2–6 points in time.

**Anatomy.** `.hl-milestones` > `.hl-milestone` (`--_x` position %, `--_h` stem height, `data-on`, `data-next`) > `.hl-milestone__flag` + `.hl-milestone__stem`

**Variants and sizes.** Past (grey), current (`brand`), next (outlined flag, dashed stem). Vary stem heights so flags don't collide.

**States.** First view: stems grow up (`scaleY` from the base) and flags fade in from left to right, `stagger-step` × 2 apart.

**Tokens.** `brand`, `on-brand`, `border-strong`, `bg-sunken`, `tile-bg`

**Direction (LTR / RTL).** Time runs left-to-right in both directions; flag labels use locale dates.

**Accessibility.** A list of dated events in the DOM (`<ol>` with `<time>`); the drawing is decorative on top.

**Don't.** More than six milestones: use Timeline.

**React API.** `MilestoneTrack` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/MilestoneTrack/preview.html`

### ScaleRating

Five discs holding dots of growing size: a rating scale without stars or faces.

**When to use.** Quick sentiment and satisfaction prompts inside a tile; effort or confidence scales.

**Anatomy.** `.hl-scale[role=radiogroup]` > 5 × `button.hl-scale__btn[role=radio][aria-checked]` > `i`; `.hl-scale-row` adds end labels

**Variants and sizes.** 5 steps; end labels ("Not at all" … "Very").

**States.** Hover: disc scales to `scale-hover` (one of two documented hover-scale exceptions) and its ring darkens. Selected: disc turns `selected-bg`, the dot turns `gauge-arc` and pops with `ease-spring`. Submitting swaps the tile to a thank-you line.

**Tokens.** `rate-disc`, `ring-border`, `selected-bg`, `gauge-arc`, `tile-bg`

**Direction (LTR / RTL).** Small-to-large runs from inline-start.

**Accessibility.** A radio group with a visible question as its label; each disc has a word label ("Good"), not a number alone.

**Don't.** Don't use colour (red–green) to encode the scale.

**React API.** `ScaleRating` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ScaleRating/preview.html`

### NotchCard

A tile whose bottom inline-end corner is bitten out by a round button, so the action looks carved into the tile.

**When to use.** Tiles that open a detail page: the notch is the affordance.

**Anatomy.** `.hl-notch` (`--_ground` = the colour behind it) > `.hl-tile` + `.hl-ring-btn.hl-notch__btn`

**Variants and sizes.** Any tile tone; the button is solid or ink.

**States.** Hover on the card: the button's arrow tilts; press: button scales. The whole card is the link.

**Tokens.** `radius-tile`, `disc-lg`, `bg-canvas` (halo), `tile-bg`

**Direction (LTR / RTL).** The notch is at the bottom inline-end corner in both directions; its arrow leans with `--hl-dir`.

**Accessibility.** One link wraps the card; the button is `aria-hidden` and not separately focusable.

**Don't.** One notch per tile. Don't put other controls near the notched corner.

**React API.** `NotchCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/NotchCard/preview.html`

### PromoTile

A violet or ink tile carrying one message and a CtaButton, textured with the Diako pill pattern.

**When to use.** One contextual prompt in a bento: enable a feature, finish setup, upgrade.

**Anatomy.** `.hl-tile.hl-tile--brand.hl-promo` > `svg.hl-promo__pattern` (pill rects in `currentColor`) + title, text, CtaButton

**Variants and sizes.** Brand or ink; dismissible with a small RingButton.

**States.** Static: the pill pattern does not move. Dismiss scales the tile to 0.96 and fades (`duration-base`), then it is removed.

**Tokens.** `brand`, `on-brand`, `tile-ink-bg`, `accent`, `radius-tile`

**Direction (LTR / RTL).** The pattern sits at inline-end and mirrors.

**Accessibility.** A heading, a sentence and one button; the pattern is `aria-hidden`.

**Don't.** One per page. Not for errors or system state (Banner, Alert).

**React API.** `PromoTile` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/PromoTile/preview.html`

## Motion

### MicroInteractions

A live gallery of Diako's micro-interactions: every one is small, fast, tied to a user action, and built from transform and opacity only.

**When to use.** Reference for implementation. Hover, press and toggle each sample; the full specification and performance budget are in `MOTION.md`.

**Anatomy.** `data-mi` on RingButton (`turn`, `tilt`, `ring`); `.hl-cta__disc`; `.hl-check__box` path draw; `.hl-switch__track::after` squash; `.hl-slide::before` thumb; `.hl-dash-pager`; `.hl-scale__btn`; `[data-reveal]` + `--i` entrance; `.hl-btn__dot::after` ping

**Variants and sizes.** Three classes of motion: feedback (≤ 140ms, on press/hover), state (220–360ms, a control changing), entrance (600ms, once per view).

**States.** All hover motion is behind `(hover: hover)`; everything is removed under `prefers-reduced-motion: reduce`, leaving instant state changes.

**Tokens.** `duration-micro`, `duration-fast`, `duration-base`, `duration-slow`, `duration-slower`, `stagger-step`, `ease-standard`, `ease-expo`, `ease-spring`, `travel-xs…lg`, `scale-press`, `scale-hover`, `scale-pop`

**Direction (LTR / RTL).** Every horizontal offset is multiplied by `--hl-dir` (1 in LTR, −1 in RTL).

**Accessibility.** Motion never carries meaning alone, never delays input, never loops while idle (the unread ping runs three times, then stops).

**Don't.** No animation of width, height, top, left, margin, box-shadow, filter or blur outside the three documented layout animations. No parallax, no scroll-jacking, no loops while idle.

**React API.** `useReveal`, `useCountUp`, `useMagnetic`, `useSharedIndicator`, `useTypeOnce` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/MicroInteractions/preview.html`

## Layout

### AppShell

The page frame of every panel: a Sidebar on the inline-start side, a Topbar, and a scrolling content column.

**When to use.** Wrap every authenticated route in one AppShell. The sidebar follows the document direction automatically (left in LTR, right in RTL); set `sidebar="end"` only when a product wants it on the opposite side.

**Anatomy.** `.hl-shell` > `.hl-sidebar` + `.hl-shell__main` > `.hl-topbar` + `.hl-shell__content`

**Variants and sizes.** `data-sidebar="end"` flips the sidebar to inline-end. `.hl-shell--inset` puts the whole main column on one `bg-surface` panel with `radius-overlay` instead of separate tiles.

**States.** Sidebar expanded / collapsed (`sidebar-width` ↔ `sidebar-width-collapsed`, the documented layout animation in MOTION.md). At and above `bp-lg` the sidebar is docked; below `bp-lg` it leaves the flow and opens as a Drawer from inline-start; below `bp-sm` a BottomNav carries the top-level destinations as well.

**Tokens.** `page-bg`, `gap-bento`, `radius-tile`, `tile-bg`, `tile-quiet-bg`, `content-max`, `topbar-height`, `sidebar-width`, `sidebar-width-collapsed`, `bp-lg`

**Direction (LTR / RTL).** Never write `left`/`right`. The shell is a flex row, so `dir` on `<html>` moves the sidebar; borders use `border-inline-end`.

**Accessibility.** `<aside aria-label>` for the sidebar, `<header>` for the topbar, one `<main>`. Provide a skip-link to `<main>` as the first focusable element.

**Don't.** Don't nest shells. Don't put page titles in the Topbar: PageHeader owns them.

**React API.** `AppShell` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/AppShell/preview.html`

### Sidebar

Vertical navigation rail with sections, nested items, counts and a user footer; collapses to an icon rail.

**When to use.** Primary navigation of a panel. Group at most 7 items per section; nest one level only.

**Anatomy.** `.hl-sidebar` > `.hl-sidebar__brand`, `.hl-sidebar__section` (`.hl-sidebar__label`, `.hl-nav-item`, `.hl-nav-sub`), `.hl-sidebar__spacer`, `.hl-sidebar__footer`

**Variants and sizes.** `data-collapsed="true"` → `sidebar-width-collapsed` icon rail (labels move into Tooltips). Re-skin through the `sidebar-*` tokens only: point `sidebar-bg` at `bg-inverse` and `sidebar-text` at `text-inverse` for a dark rail, or give `sidebar-border` the value of `border-subtle` for a ruled layout.

**States.** Nav item: rest (`sidebar-text`), hover (`sidebar-item-hover`), active `aria-current="page"` (ink pill: `sidebar-item-active` + `sidebar-item-active-text`), expanded `aria-expanded`, disabled `aria-disabled`, focus (`shadow-focus`). A sub-item's active state is the hover fill + 600 weight, so one ink pill marks the section.

**Tokens.** `sidebar-bg` (= `page-bg`), `sidebar-border` (transparent by default), `sidebar-text`, `sidebar-item-hover`, `sidebar-item-active`, `sidebar-item-active-text`, `sidebar-width`, `sidebar-width-collapsed`, `nav-item-height`, `radius-control`, `radius-card` (user footer)

**Direction (LTR / RTL).** The sub-list guide is `border-inline-start`; chevrons rotate, they don't mirror. Section labels drop uppercase tracking in Persian.

**Accessibility.** `<nav>` per section, `aria-current="page"` on the active link, `aria-expanded` on group toggles, visible labels or `aria-label` + Tooltip when collapsed.

**Don't.** Don't use brand violet for the active item: ink marks selection, violet marks data. Don't put more than one badge on an item.

**React API.** `Sidebar`, `SidebarSection`, `NavItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Sidebar/preview.html`

### Topbar

The bar above the content (`topbar-height`), drawn as a quiet tile floating on `page-bg`: sidebar toggle, global search, context switcher, notifications and the user avatar.

**When to use.** One per AppShell. Keep it to global tools; page-level actions belong in PageHeader.

**Anatomy.** `.hl-topbar` > controls, `.hl-topbar__spacer`, `.hl-topbar__search`, `.hl-context` (context switcher pill)

**Variants and sizes.** Search may be omitted or replaced by a Breadcrumb. `.hl-context` is the workspace / product switcher.

**States.** Icon buttons carry a `.hl-btn__dot` for unread state. Sticky by default in the shell.

**Tokens.** `topbar-height`, `topbar-bg` (= `tile-quiet-bg`), `topbar-border` (transparent by default), `radius-tile`, `pad-tile`, `bg-raised` (controls sitting on it)

**Direction (LTR / RTL).** Order follows reading direction: toggle and search at inline-start, account at inline-end. The panel icon mirrors (`.hl-icon--flip`).

**Accessibility.** `<header>`; every icon-only button has `aria-label`; the unread dot is announced through the label ("Notifications, 3 unread").

**Don't.** Don't exceed five controls on the end side.

**React API.** `Topbar`, `ContextSwitcher` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Topbar/preview.html`

### PageHeader

Title, one-line description and page actions, on a quiet tile.

**When to use.** First child of `.hl-shell__content` on every page.

**Anatomy.** `.hl-page-header` > `.hl-page-header__text` (`__title`, `__desc`) + `.hl-page-header__actions`

**Variants and sizes.** Default: a quiet tile. `.hl-page-header--plain` drops the tile (no ground, no radius) when Tabs or a ProfileHeader follow directly. Optional Breadcrumb above the title.

**States.** Static. Actions wrap below the title under `bp-md`.

**Tokens.** `tile-quiet-bg`, `radius-tile`, type `h1` (Persian: `fa-h1`), `body`, `text-secondary`, `space-6`, `space-8`

**Direction (LTR / RTL).** Actions sit at inline-end; title drops negative tracking and uses `fa-h1` metrics in Persian.

**Accessibility.** The title is the page's only `<h1>`.

**Don't.** At most one primary Button; the rest are secondary or ghost.

**React API.** `PageHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/PageHeader/preview.html`

### TopNav

Horizontal main navigation: brand, ink-pill links, and account tools in one 72px bar. The sidebar-less shell of the reference dashboard.

**When to use.** Panels with seven or fewer top-level sections, or marketing-adjacent customer portals. Use Sidebar when sections nest or exceed seven.

**Anatomy.** `.hl-topnav` > `.hl-topnav__brand`, `.hl-topnav__nav` > `.hl-topnav__link[aria-current]`, `.hl-topnav__end`

**Variants and sizes.** Links centred (default) or start-aligned (`justify-content: flex-start` on the nav). Below `bp-lg` the links move into the Drawer; below `bp-sm` the top-level ones also go to a BottomNav.

**States.** Link: rest (`text-secondary`), hover (`bg-hover`), current (`selected-bg` pill), focus.

**Tokens.** `topnav-height`, `topbar-bg`, `topbar-border`, `selected-bg`, `selected-text`, `radius-control`, `pad-page-x`

**Direction (LTR / RTL).** Brand at inline-start, account at inline-end; link order mirrors.

**Accessibility.** `<header>` + `<nav aria-label>`; `aria-current="page"` on the active link.

**Don't.** Don't combine with a Sidebar that repeats the same links.

**React API.** `TopNav` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/TopNav/preview.html`

### Grid

The 12-column page grid that lays out cards and sections with one gutter token.

**When to use.** Arranging dashboard widgets. KPI rows are 4 × span 3; a chart beside a list is 8 + 4.

**Anatomy.** `.hl-grid` > `.hl-col-3|4|6|8|9|12`; `.hl-grid--auto` for equal cards that wrap

**Variants and sizes.** Fixed spans or auto-fill (min 240px).

**States.** Below `bp-md` every column spans 12.

**Tokens.** `gap-grid`, `bp-md`

**Direction (LTR / RTL).** Columns flow from inline-start; nothing to mirror by hand.

**Accessibility.** Keep DOM order equal to reading order.

**Don't.** Don't nest grids more than one level. Don't hard-code pixel widths on columns.

**React API.** `Grid`, `GridItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Grid/preview.html`

### Divider

A hairline that separates content, optionally carrying a short label.

**When to use.** Between groups inside a card or form, around an "or" in auth, and vertically between toolbar groups.

**Anatomy.** `hr.hl-divider` (empty) · `div.hl-divider` with text · `.hl-divider--vertical`

**Variants and sizes.** Plain, labelled, vertical.

**States.** Static.

**Tokens.** `border-subtle`, `border-default`, `text-muted`, `border-hairline`

**Direction (LTR / RTL).** Symmetric.

**Accessibility.** `<hr>` when it separates content; `role="presentation"` for the labelled and vertical forms.

**Don't.** Don't stack dividers with card borders. Prefer whitespace first.

**React API.** `Divider` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Divider/preview.html`

### SectionHeader

The title row of a page section or card group: heading, one-line description, actions.

**When to use.** Above every section under the PageHeader.

**Anatomy.** `.hl-section-header` > text (`__title`, `__desc`) + `.hl-section-header__actions`

**Variants and sizes.** With description, with actions, with a count Badge beside the title.

**States.** Static; actions wrap under the title on narrow widths.

**Tokens.** type `h3` (Persian `fa-h3`), `body-sm`, `text-muted`, `gap-inline`

**Direction (LTR / RTL).** Actions at inline-end.

**Accessibility.** The title is an `<h2>` in document order.

**Don't.** No more than two actions; overflow goes into a DropdownMenu.

**React API.** `SectionHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/SectionHeader/preview.html`

### AuthCard

The sign-in, sign-up and reset card shown alone on `bg-canvas`.

**When to use.** Every unauthenticated page: sign in, register, forgot password, OTP verification, invite acceptance.

**Anatomy.** `.hl-auth` > brand, `.hl-auth__head` (`__title`, `__desc`), `.hl-auth__form`, Divider, alternate provider Button, `.hl-auth__foot`

**Variants and sizes.** Sign in (shown), register (adds fields), reset (one field), verify (OTPInput). Large (`lg`) controls throughout.

**States.** Submit loading (Button `loading`), form error (Alert `danger` above the form), field errors (FormField).

**Tokens.** `auth-width`, `card-bg`, `card-border`, `radius-overlay`, `space-8`, `control-lg`, type `h2`

**Direction (LTR / RTL).** Email and password inputs stay `dir="ltr"`; everything else mirrors.

**Accessibility.** One `<h1>`, real `<form>` with `autocomplete` attributes, show-password is a labelled toggle button, errors announced with `role="alert"`.

**Don't.** No marketing copy or illustration inside the card. One primary action.

**React API.** `AuthCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/AuthCard/preview.html`

## Actions

### Button

Pill-shaped action. Ink (`primary`) is the default call to action; violet (`brand`) is reserved for the single promotional action of a view.

**When to use.** Any command. One `primary` per region; pair it with `secondary` or `ghost`.

**Anatomy.** `.hl-btn` + optional leading/trailing `.hl-icon`, `.hl-badge`, `.hl-spinner`

**Variants and sizes.** variant: `primary` (default) · `brand` · `secondary` · `soft` · `ghost` · `danger` · `link`. size: `sm` 32 · `md` 40 · `lg` 48. `.hl-btn--block` fills the row.

**States.** rest → hover (`--_bg-hover`) → pressed (`scale-press`, `duration-micro`) → focus-visible (`shadow-focus`) → loading (`data-loading`, spinner replaces the leading icon, width is kept) → disabled (`opacity-disabled`, no pointer events).

**Tokens.** `button-primary-bg`, `button-primary-bg-hover`, `button-primary-text`, `button-brand-*`, `button-secondary-*`, `button-soft-bg`, `button-ghost-hover`, `button-danger-*`, `control-sm|md|lg`, `pad-control-x`, `radius-control`, `scale-press`, `duration-micro`, type `label`

**Direction (LTR / RTL).** Icon order follows DOM order, so a leading icon is always at inline-start. Directional icons (arrows, chevron-right) get `.hl-icon--flip`.

**Accessibility.** Use `<button>`; `<a class="hl-btn">` only for navigation. Loading sets `aria-busy="true"` and keeps the label. Min target 32px.

**Don't.** Don't use `brand` and `primary` side by side. Don't use lime as a button fill. Don't truncate labels: keep them to one or two words.

**React API.** `Button` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Button/preview.html`

### IconButton

A square-to-circle Button holding one icon, with an optional unread dot.

**When to use.** Toolbars, table row actions, Topbar tools, close buttons.

**Anatomy.** `.hl-btn.hl-btn--icon` > `.hl-icon` (+ `.hl-btn__dot`)

**Variants and sizes.** Every Button variant and size. `soft` is the default in toolbars, `ghost` inside rows and cards.

**States.** Same as Button. The dot uses `brand` with a 2px halo in the colour of the surface the button sits on (`bg-surface` by default).

**Tokens.** Button tokens, `icon-md`, `radius-control`, `brand`

**Direction (LTR / RTL).** Mirror only directional icons with `.hl-icon--flip`. The dot sits at inline-end.

**Accessibility.** `aria-label` is required; pair with a Tooltip showing the same text.

**Don't.** Don't use an icon whose meaning needs a label; use a Button with text.

**React API.** `IconButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/IconButton/preview.html`

### SegmentedControl

A compact set of mutually exclusive options; the selected one is an ink pill.

**When to use.** Switching a view's range or mode in place: chart period (1D · 1W · 1M · 1Y), list / grid, density.

**Anatomy.** `.hl-seg` > `.hl-seg__item[aria-pressed]`

**Variants and sizes.** Default sits in a `bg-sunken` track. `.hl-seg--plain` drops the track (as under a chart).

**States.** rest, hover (text darkens), selected (`selected-bg`, jumps: use SlideToggle when the change should glide), pressed (`scale-press`), focus, disabled.

**Tokens.** `bg-sunken`, `selected-bg`, `selected-text`, `control-sm`, `radius-control`, type `label-sm`

**Direction (LTR / RTL).** Order mirrors with direction; time ranges keep ascending order from inline-start.

**Accessibility.** `role="radiogroup"` with `role="radio"` + `aria-checked`, arrow keys move selection.

**Don't.** Not for navigation between pages (use Tabs). Max 5 options.

**React API.** `SegmentedControl` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/SegmentedControl/preview.html`

### ButtonGroup

Buttons joined into one control: a split button (action + menu) or a set of related toggles.

**When to use.** A default action with alternatives (Export ▾), or 2–4 tightly related actions.

**Anatomy.** `.hl-btn-join` > `.hl-btn`…; `.hl-btn-join--split` for action + chevron

**Variants and sizes.** Split (primary or secondary) · toggle group (`aria-pressed`).

**States.** Each segment has Button states; the pressed toggle takes `selected-bg`.

**Tokens.** `radius-control`, `selected-bg`, `button-secondary-border`

**Direction (LTR / RTL).** Outer corners use logical radii, so the rounded ends swap sides in RTL.

**Accessibility.** `role="group"` + `aria-label`; the menu half has its own label ("More export options").

**Don't.** Don't join unrelated actions. Max four segments.

**React API.** `ButtonGroup`, `SplitButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ButtonGroup/preview.html`

### CopyButton

A read-only value with a one-tap copy action and a confirmed state.

**When to use.** API keys, IDs, invite links, hostnames.

**Anatomy.** `.hl-copy` > `.hl-copy__value` + IconButton; `data-copied="true"` for 2s after copying

**Variants and sizes.** Field form (value + button) or a bare IconButton next to text.

**States.** rest, hover, copied (button turns `success` with a check for 2s, then reverts).

**Tokens.** `field-bg-soft`, `radius-field`, `success`, `on-success`, `font-mono`

**Direction (LTR / RTL).** The value is always LTR mono; the button sits at inline-end.

**Accessibility.** Button label switches to "Copied" and is announced via `aria-live="polite"`.

**Don't.** Don't truncate values the user must verify by eye; wrap instead.

**React API.** `CopyButton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/CopyButton/preview.html`

## Navigation

### Tabs

Switches between sibling views. Underline tabs for in-page sections, pill tabs for top-level navigation.

**When to use.** Underline: sections of one page (Run as admin · Admin sessions · Servers). Pill: a horizontal main nav when a panel has no sidebar.

**Anatomy.** `.hl-tabs` > `.hl-tab[aria-selected]`

**Variants and sizes.** `.hl-tabs--pill` for the ink-pill navigation. A tab may carry a count Badge.

**States.** rest (`tab-text`), hover (`tab-text-active`), selected (`tab-indicator` underline 2px / `selected-bg` pill), focus, disabled (`text-disabled`).

**Tokens.** `tab-text`, `tab-text-active`, `tab-indicator`, `border-subtle`, `border-thick`, `selected-bg`, `selected-text`, `radius-control`, `tab-height`, `space-5`

**Direction (LTR / RTL).** Tab order and the indicator follow direction automatically. The indicator glides between tabs with `duration-slow` + `ease-expo` (Base UI `Tabs.Indicator` exposes the active tab's position as CSS variables; transition its `transform`, not its `left`/`width`).

**Accessibility.** Base UI Tabs: `role="tablist"` / `tab` / `tabpanel`, roving tabindex, arrow keys respect direction (ArrowRight = previous in RTL) through Base UI's DirectionProvider.

**Don't.** Don't mix both variants in one bar. Don't wrap to two lines: scroll horizontally.

**React API.** `Tabs`, `Tab` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Tabs/preview.html`

### Breadcrumb

The path from the panel root to the current page.

**When to use.** Pages three or more levels deep, above the PageHeader title or in the Topbar.

**Anatomy.** `ol.hl-crumbs` > `li` > `a` / `[aria-current="page"]`, separated by a small chevron icon

**Variants and sizes.** Collapse the middle to an ellipsis menu beyond four levels.

**States.** Link rest (`text-secondary`), hover (underline, `text-primary`), current (`text-primary`, 500).

**Tokens.** `text-muted`, `text-secondary`, `text-primary`, type `body-sm`, `space-2`

**Direction (LTR / RTL).** Separator chevrons take `.hl-icon--flip` so they point along the reading direction.

**Accessibility.** `<nav aria-label="Breadcrumb">`, `aria-current="page"` on the last item.

**Don't.** Don't make the current page a link.

**React API.** `Breadcrumb` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Breadcrumb/preview.html`

### Pagination

Page-by-page navigation for tables and lists.

**When to use.** Under a Table when results exceed one page. Pair with a page-size Select at inline-start.

**Anatomy.** `.hl-pager` > `.hl-pager__item` (`aria-current="page"`), `.hl-pager__gap`

**Variants and sizes.** Full (numbers) or compact (prev / next + "3 of 16").

**States.** rest, hover (`bg-hover`), current (ink disc), disabled (prev on first page).

**Tokens.** `control-sm`, `selected-bg`, `selected-text`, `bg-hover`, `ring-border` (prev/next rings), `radius-control`

**Direction (LTR / RTL).** Prev/next chevrons take `.hl-icon--flip`. Numerals follow the locale (Persian digits under `lang=fa`).

**Accessibility.** `<nav aria-label="Pagination">`, each item labelled ("Page 3"), `aria-current="page"`.

**Don't.** Don't show more than seven items; collapse with gaps.

**React API.** `Pagination` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Pagination/preview.html`

### SideTabs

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

Reference markup: `components/SideTabs/preview.html`

### FilterBar

A row of filter chips, an add-filter chip, sort and view controls above a list or table.

**When to use.** When users combine several filters. For a single search field use the Table toolbar alone.

**Anatomy.** `.hl-filterbar` > `.hl-filterbar__label`, `.hl-chip` (applied, removable), `.hl-chip--dashed` (add filter), `.hl-filterbar__spacer`, sort Select, view SegmentedControl

**Variants and sizes.** Applied filters show `Field: value` and a remove button; the dashed chip opens a menu of fields.

**States.** Chip states from Chip. "Clear all" appears once two or more filters are applied.

**Tokens.** `gap-inline`, `border-default`, `text-secondary`, `control-sm`

**Direction (LTR / RTL).** Order mirrors; remove buttons stay at inline-end of each chip.

**Accessibility.** A `role="group"` with `aria-label="Filters"`; each remove button names its filter.

**Don't.** Don't hide applied filters behind a counter.

**React API.** `FilterBar` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/FilterBar/preview.html`

### Stepper

Shows progress through a fixed sequence of steps.

**When to use.** Multi-step forms and onboarding (3–6 steps). Horizontal above the form, vertical beside it.

**Anatomy.** `ol.hl-stepper` > `li.hl-step` (`data-status="done|error"`, `aria-current="step"`) > `.hl-step__top` (`__dot`, `__line`), `.hl-step__title`, description

**Variants and sizes.** Horizontal (default) · `.hl-stepper--vertical`. Numbered dots; done shows a check.

**States.** upcoming (outlined dot), current (`selected-bg` dot + description), done (filled dot + filled connector), error (`danger` dot). The connector fills with `scaleX` from inline-start over `duration-slow`.

**Tokens.** `selected-bg`, `selected-text`, `border-strong`, `border-subtle`, `danger`, `border-thick`

**Direction (LTR / RTL).** Steps run from inline-start; numerals follow the locale.

**Accessibility.** `<ol>` with `aria-current="step"`; done steps are links back when navigation is allowed.

**Don't.** Don't use for more than six steps or for non-linear sections (use Tabs).

**React API.** `Stepper`, `Step` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Stepper/preview.html`

### CommandPalette

A keyboard-first search dialog (⌘K) over pages, records and actions.

**When to use.** Global quick navigation in any panel with more than ~10 destinations.

**Anatomy.** `.hl-palette` > `.hl-palette__search` (icon, input, `.hl-kbd`), `.hl-palette__list` (`.hl-menu__label`, `.hl-menu__item`), `.hl-palette__foot`

**Variants and sizes.** Grouped results, recent items when empty, a no-results EmptyState line.

**States.** Item highlighted (`data-highlighted`, `menu-item-hover`) follows arrow keys and pointer. Opens like a Modal: scale 0.96 + fade (`duration-slow`, `ease-enter`) over the scrim.

**Tokens.** `palette-width`, `menu-bg`, `menu-border`, `radius-overlay`, `shadow-overlay`, `kbd-bg`, `kbd-text`

**Direction (LTR / RTL).** Text mirrors; key chips are always LTR.

**Accessibility.** Built from Base UI Dialog + Autocomplete: `role="dialog"` containing a combobox and listbox; the highlight is announced; Escape closes.

**Don't.** Not a replacement for visible navigation.

**React API.** `CommandPalette` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/CommandPalette/preview.html`

### TreeView

A collapsible hierarchy of rows.

**When to use.** Folder structures, org units, nested permissions, category pickers.

**Anatomy.** `ul.hl-tree[role=tree]` > `li[aria-expanded]` > `.hl-tree__row[aria-selected]` (chevron, icon, label, `.hl-tree__meta`) + nested `ul`

**Variants and sizes.** With icons, with counts, with checkboxes for multi-select.

**States.** Row: rest, hover, selected (`bg-sunken` + 600), expanded (chevron rotates 90°), focus.

**Tokens.** `radius-item`, `bg-hover`, `bg-sunken`, `border-subtle`, `text-muted`

**Direction (LTR / RTL).** Indent guide is `border-inline-start`; the chevron mirrors, then rotates.

**Accessibility.** `role="tree"` / `treeitem` / `group`, arrow keys expand, collapse and move (Left/Right swap in RTL).

**Don't.** Don't nest deeper than four levels.

**React API.** `TreeView`, `TreeItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/TreeView/preview.html`

### Link

Text navigation in violet, underlined on hover; the inline form is always underlined.

**When to use.** Navigation inside copy, "View all", external references. Commands are Buttons, not Links.

**Anatomy.** `a.hl-link` (+ trailing icon) · `.hl-link--inline` · `.hl-link--quiet`

**Variants and sizes.** Standalone (500 weight, underline on hover) · inline (inherits weight, underlined) · quiet (`text-secondary`) · external (trailing icon).

**States.** rest (`link`), hover (`link-hover` + underline), focus (`shadow-focus`), disabled.

**Tokens.** `link`, `link-hover`, `text-secondary`, `radius-check` (focus outline shape)

**Direction (LTR / RTL).** Trailing arrows take `.hl-icon--flip`; the external icon does not mirror.

**Accessibility.** Real `<a href>`; external links announce "opens in a new tab".

**Don't.** Don't rely on colour alone inside paragraphs: inline links stay underlined.

**React API.** `Link` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Link/preview.html`

### BottomNav

The mobile tab bar: up to five destinations with icon and label.

**When to use.** Below `bp-sm`, for the 3–5 top-level destinations. The Sidebar still opens as a Drawer for everything else.

**Anatomy.** `nav.hl-bottomnav` > `.hl-bottomnav__item[aria-current]` > `.hl-bottomnav__icon` + label

**Variants and sizes.** 3–5 items; an unread dot on the icon.

**States.** rest (`text-muted`), current (ink pill behind the icon, `text-primary` label), pressed.

**Tokens.** `bottomnav-height`, `touch-min`, `selected-bg`, `selected-text`, `topbar-bg`, `topbar-border`

**Direction (LTR / RTL).** Item order mirrors.

**Accessibility.** `<nav>` with labelled links; never icon-only.

**Don't.** More than five destinations go into a "More" sheet.

**React API.** `BottomNav` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/BottomNav/preview.html`

## Forms

### Input

Single-line text field in the pill shape, with optional icon, affix and keyboard hint; `--area` turns it into a Textarea.

**When to use.** Free text, numbers, search. Wrap in FormField for a label and messages.

**Anatomy.** `.hl-input` (the visual box) > optional `.hl-icon`, native `input` / `textarea`, `.hl-input__affix`, `.hl-input__kbd`

**Variants and sizes.** `outline` (default, `field-border`) · `.hl-input--soft` (borderless `field-bg-soft`, for search and toolbars). size `sm` 32 · `md` 40 · `lg` 48. `.hl-input--area` = textarea with `radius-field-area`.

**States.** rest → hover (`field-border-hover`) → focus-within (`field-border-focus` + `shadow-focus`) → filled → invalid (`aria-invalid`, `field-border-invalid`) → disabled (`field-bg-disabled`, `text-disabled`) → read-only (lock icon at inline-end).

**Tokens.** `field-bg`, `field-bg-soft`, `field-bg-disabled`, `field-border`, `field-border-hover`, `field-border-focus`, `field-border-invalid`, `field-text`, `field-placeholder`, `shadow-focus`, `control-*`, `radius-field`, `radius-field-area`, `pad-field-x`

**Direction (LTR / RTL).** Text aligns to `start`. Force `dir="ltr"` on the native input for emails, URLs, codes and phone numbers even in a Persian form, and keep `text-align: start` so it stays on the reading edge.

**Accessibility.** A visible label through FormField, or `aria-label` for search. Errors linked with `aria-describedby`. Placeholder is never the label.

**Don't.** Don't use `soft` inside forms: borderless fields are for search only. Don't put two icons on the same side.

**React API.** `Input`, `Textarea` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Input/preview.html`

### Select

A pill trigger that opens a DropdownMenu of options.

**When to use.** Choosing one of 5+ options, page size, filters. Under 5 visible options prefer SegmentedControl or Radio.

**Anatomy.** `button.hl-input` > `.hl-select__value` + chevron; the list is a `.hl-menu` with `.hl-menu__item[aria-selected]`

**Variants and sizes.** Same variants and sizes as Input. Multi-select shows Chips in the trigger.

**States.** rest, hover, open (`data-popup-open` on the trigger: focus ring stays, chevron rotates 180°), highlighted option (`data-highlighted`), selected option (600 weight + check at inline-end), invalid, disabled. The list opens with the popover transition in MOTION.md.

**Tokens.** Input tokens + `menu-bg`, `menu-border`, `menu-item-hover`, `shadow-popover`, `radius-popover`, `radius-item`, `pad-menu`, `z-dropdown`

**Direction (LTR / RTL).** The chevron stays at inline-end; the menu aligns to the trigger's inline-start edge.

**Accessibility.** Base UI Select: `role="combobox"` + `listbox`, type-ahead, Escape closes and returns focus to the trigger.

**Don't.** Don't use for actions (that is a DropdownMenu). Don't hide a required choice behind a placeholder that looks like a value.

**React API.** `Select` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Select/preview.html`

### Checkbox

A 20px box for independent on/off choices; checked is an ink fill.

**When to use.** Multi-select lists, table row selection, consent. For an instant setting use Switch.

**Anatomy.** `label.hl-check` > native `input[type=checkbox]` + `.hl-check__box` (check svg) + `.hl-check__text` (optional `<small>` description)

**Variants and sizes.** With description; indeterminate (dash) for a parent of mixed children.

**States.** unchecked, hover (border `field-border-hover`), checked (`selected-bg`; the box pops and the tick draws itself), indeterminate (dash), focus (`shadow-focus`), invalid (`field-border-invalid`), disabled.

**Tokens.** `field-bg`, `field-border`, `selected-bg`, `selected-text`, `radius-check`, `check-size`, `scale-pop`, `space-3`

**Direction (LTR / RTL).** The box is always at inline-start of the label.

**Accessibility.** The native input stays in the DOM (visually hidden), so Space toggles and forms submit. Group with `<fieldset><legend>`.

**Don't.** Don't use brand violet for the checked state.

**React API.** `Checkbox` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Checkbox/preview.html`

### Radio

A 20px disc for choosing exactly one option from a short list.

**When to use.** 2–5 mutually exclusive options that should all be visible.

**Anatomy.** `label.hl-check.hl-check--radio` > native `input[type=radio]` + `.hl-check__box` + `.hl-check__text`

**Variants and sizes.** Stacked (default) or inline; with description.

**States.** unselected, hover, selected (`selected-bg` disc; the inner dot scales in with `ease-spring`), focus, disabled.

**Tokens.** `field-bg`, `field-border`, `selected-bg`, `selected-text`, `radius-full`, `check-size`

**Direction (LTR / RTL).** Same as Checkbox.

**Accessibility.** Group in `<fieldset>` with a `<legend>`; arrow keys move within the group.

**Don't.** Don't use for more than five options (Select).

**React API.** `RadioGroup`, `Radio` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Radio/preview.html`

### Switch

A 40×24 toggle for settings that apply immediately.

**When to use.** Instant on/off settings. If the change needs a Save button, use Checkbox.

**Anatomy.** `label.hl-switch` > native `input[type=checkbox][role=switch]` + `.hl-switch__track` + label text

**Variants and sizes.** Label at inline-end (default) or a settings row with the switch pushed to inline-end.

**States.** off (`switch-track-off`), on (`selected-bg` track, `selected-text` thumb), pressed (thumb widens), focus, disabled. Thumb travels with `duration-base` + `ease-spring`.

**Tokens.** `switch-track-off`, `switch-thumb`, `selected-bg`, `selected-text`, `switch-width`, `switch-height`, `shadow-xs`, `radius-full`

**Direction (LTR / RTL).** The thumb rests at inline-start when off and moves to inline-end when on, so it mirrors in RTL with no extra code (`margin-inline-start`).

**Accessibility.** `role="switch"` + `aria-checked` via the native checkbox; the label states the setting, not the state.

**Don't.** Don't label it "On/Off".

**React API.** `Switch` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Switch/preview.html`

### FormField

The label, hint and error wrapper around any form control.

**When to use.** Every labelled control in a form. Stack fields with `space-5`; group sections with an `h4` and `space-8`.

**Anatomy.** `.hl-field` > `.hl-field__label` (+ `.hl-field__req`), control, `.hl-field__hint` or `.hl-field__error`

**Variants and sizes.** Stacked (default). `.hl-field--row` puts the label in a 1fr column and the control in 2fr for settings pages.

**States.** default (hint), invalid (error replaces hint, icon + `danger-text`), disabled (label stays `text-primary`), required (asterisk in `danger-text` + `aria-required`).

**Tokens.** `field-label`, `field-hint`, `danger-text`, type `label`, `caption`, `space-1-5`

**Direction (LTR / RTL).** Label and messages align to `start`; the row layout mirrors automatically.

**Accessibility.** `<label for>` or wrapping label; hint and error ids joined in `aria-describedby`; error announced with `role="alert"`.

**Don't.** Don't show hint and error together. Don't validate on every keystroke: validate on blur, re-validate on change once invalid.

**React API.** `FormField` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/FormField/preview.html`

### Textarea

Multi-line text field with an optional character counter.

**When to use.** Notes, reasons, descriptions: anything longer than one line.

**Anatomy.** `.hl-input.hl-input--area` > `textarea`; under it `.hl-field__foot` (`.hl-field__hint` + `.hl-field__count`)

**Variants and sizes.** Fixed rows, auto-grow, with counter.

**States.** Same as Input. The counter turns `danger-text` past the limit and the field becomes invalid.

**Tokens.** `radius-field-area`, `field-bg`, `field-border`, `field-hint`, type `body`

**Direction (LTR / RTL).** Text aligns to start; the counter sits at inline-end and uses locale digits.

**Accessibility.** Counter is linked with `aria-describedby` and announced politely near the limit.

**Don't.** Don't use for single-line values. Don't disable resize without auto-grow.

**React API.** `Textarea` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Textarea/preview.html`

### NumberInput

A numeric field with decrement and increment buttons.

**When to use.** Quantities, limits, durations with a sensible step. Free-form numbers (prices, IDs) use Input.

**Anatomy.** `.hl-input.hl-number` > `input[inputmode=numeric]`, optional `.hl-input__affix`, `.hl-number__btns` (two small IconButtons)

**Variants and sizes.** With unit affix; sizes from Input.

**States.** Input states, plus min/max reached (that button disabled). Hold to repeat.

**Tokens.** Input tokens, `control-sm` buttons, `tabular-nums`

**Direction (LTR / RTL).** Minus then plus in DOM order, so plus is nearest the inline-end edge in both directions.

**Accessibility.** Base UI NumberField: spinbutton semantics, buttons labelled "Decrease"/"Increase", ArrowUp/Down step, hold to repeat.

**Don't.** Don't use steppers for values users will type (phone, year).

**React API.** `NumberInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/NumberInput/preview.html`

### PasswordInput

A password field with a show/hide toggle and an optional four-step strength meter.

**When to use.** Sign-in (toggle only) and set-password forms (toggle + strength + rules).

**Anatomy.** `.hl-input` > lock icon, `input[type=password]`, toggle IconButton; `.hl-strength[data-level="1-4"]` > 4 × `i`; hint text names the level

**Variants and sizes.** With or without strength meter.

**States.** Input states; strength 1 weak (`danger`), 2 fair (`warning`), 3 good (`info`), 4 strong (`chart-positive`), always with the word.

**Tokens.** Input tokens, `progress-track`, `danger`, `warning`, `info`, `chart-positive`

**Direction (LTR / RTL).** The value is always `dir="ltr"`; the toggle stays at inline-end.

**Accessibility.** Toggle is a button with `aria-pressed` and a label that states the action; strength text is `aria-live="polite"`.

**Don't.** Never block paste. Don't show strength on sign-in.

**React API.** `PasswordInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/PasswordInput/preview.html`

### OTPInput

Six single-character cells for a one-time code.

**When to use.** Two-factor and email/SMS verification.

**Anatomy.** `.hl-otp[role=group]` > 6 × `input` (+ `.hl-otp__sep` after the third)

**Variants and sizes.** 4 or 6 cells; with or without separator.

**States.** Cell: empty, focused (`shadow-focus`), filled, invalid (whole group, with an error line). Auto-advance on input, Backspace moves back, paste fills all.

**Tokens.** `otp-cell`, `radius-field-area`, `field-border`, `field-border-focus`, `field-border-invalid`

**Direction (LTR / RTL).** Digits are entered left-to-right in every locale: the group is `direction: ltr`.

**Accessibility.** Base UI OTP Field: a group label, each cell labelled "Digit n", `autocomplete="one-time-code"`, paste fills all cells.

**Don't.** Don't auto-submit without a visible confirmation state.

**React API.** `OTPInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/OTPInput/preview.html`

### Slider

A draggable thumb on a track for choosing a value or a range.

**When to use.** Approximate values where the position matters more than the number: thresholds, volume, price range.

**Anatomy.** `.hl-slider` (`--_a`, `--_b` in %) > `.hl-slider__track` > `.hl-slider__fill` + `.hl-slider__thumb` (`--a` for the range start); `.hl-slider-row` adds label, value and scale

**Variants and sizes.** Single · range (two thumbs) · `.hl-slider--ink` · with value Tooltip while dragging.

**States.** rest, hover (thumb scales to `scale-hover`: one of two documented hover-scale exceptions), dragging (Tooltip visible), focus (`shadow-focus` on thumb), disabled.

**Tokens.** `progress-track`, `progress-fill`, `switch-thumb`, `shadow-thumb`, `progress-height`, `scale-hover`

**Direction (LTR / RTL).** Positions use `inset-inline-start`, so the minimum is on the right in RTL and the fill grows leftward.

**Accessibility.** Base UI Slider: each thumb is `role="slider"` with value, min, max and `aria-valuetext` including units; arrow keys step (Left/Right follow direction), Page keys jump.

**Don't.** Don't use when an exact number is required: pair with NumberInput or use it alone.

**React API.** `Slider` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Slider/preview.html`

### DatePicker

A date field that opens a month calendar; Gregorian for `en`, Jalali for `fa`.

**When to use.** Picking one date. Known dates far in the past (birthdays) are faster as typed Input.

**Anatomy.** trigger `.hl-input` (calendar icon + value) → `.hl-calendar` > `.hl-calendar__head`, `.hl-calendar__grid` (`.hl-calendar__dow`, `button.hl-day`), `.hl-calendar__foot`

**Variants and sizes.** With or without footer (Today / Apply); month and year jump from the title.

**States.** Day: rest, hover, today (`aria-current="date"`, ring), selected (`selected-bg`), outside month (`text-disabled`), disabled (struck through), focus.

**Tokens.** `calendar-day`, `menu-bg`, `menu-border`, `radius-popover`, `shadow-popover`, `selected-bg`, `selected-text`, `border-strong`

**Direction (LTR / RTL).** Persian locale: Jalali calendar, week starts Saturday, Persian digits, grid flows right-to-left. Prev/next chevrons mirror. Store ISO dates; format at the edge.

**Accessibility.** `role="dialog"` + `grid`; arrow keys move by day (direction-aware), PageUp/Down by month; the trigger is also typeable.

**Don't.** Don't open a calendar for a year-first choice. Don't close on day click when a footer is shown.

**React API.** `DatePicker`, `Calendar` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DatePicker/preview.html`

### DateRangePicker

Presets beside a calendar for choosing a start and end date.

**When to use.** Report periods and table date filters.

**Anatomy.** `.hl-daterange` > `.hl-daterange__presets` (`.hl-menu__item`) + `.hl-calendar` with `data-in-range`, `data-range-start`, `data-range-end` days

**Variants and sizes.** Presets + one month (shown) or two months side by side on wide screens.

**States.** Range band `brand-subtle`; the two ends are `selected-bg` discs squared toward the band. Hover previews the range before the second click.

**Tokens.** DatePicker tokens + `brand-subtle`, `menu-item-hover`

**Direction (LTR / RTL).** The band's squared corners use logical radii; presets sit at inline-start.

**Accessibility.** Announce "start date" / "end date" on the ends; presets are a listbox.

**Don't.** Don't allow an end before the start: swap them.

**React API.** `DateRangePicker` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DateRangePicker/preview.html`

### Combobox

A text field that filters a list of options as you type.

**When to use.** Choosing from long lists (users, computers, cities) and async search.

**Anatomy.** `.hl-input` (search icon, input, clear or chevron) + `.hl-menu[role=listbox]` > `.hl-menu__item` with `<mark>` on the match, or `.hl-menu__empty`

**Variants and sizes.** Single value · with avatar/description rows · async (Spinner at inline-end) · creatable ("Create ‘x’").

**States.** closed, open, option highlighted, selected (check at inline-end), loading, no results.

**Tokens.** Input and DropdownMenu tokens

**Direction (LTR / RTL).** Menu aligns to the field's start edge; matches are bold, never coloured.

**Accessibility.** Base UI Combobox: `role="combobox"` + `aria-expanded` + `aria-controls` + active-descendant highlight.

**Don't.** Under seven options use Select.

**React API.** `Combobox` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Combobox/preview.html`

### TagInput

A field that holds several values as removable chips.

**When to use.** Multi-select with free entry: recipients, labels, allowed domains.

**Anatomy.** `.hl-taginput` > `.hl-chip` (+ `.hl-chip__remove`)… + `input`

**Variants and sizes.** Free text (Enter or comma adds) · restricted to options (opens a Combobox list).

**States.** rest, focus-within (`shadow-focus`), invalid chip (danger soft Badge style), disabled. Backspace on an empty input selects the last chip.

**Tokens.** `radius-field-area`, `field-bg`, `field-border`, Chip tokens

**Direction (LTR / RTL).** Chips flow from inline-start and wrap; the input follows the last chip.

**Accessibility.** Each chip's remove button is labelled; the list is announced as "n selected".

**Don't.** Don't use for more than ~20 values: show a count and a manage dialog.

**React API.** `TagInput` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/TagInput/preview.html`

### FileUpload

A dashed dropzone plus a list of files with progress, success and error rows.

**When to use.** Attachments, imports (CSV), avatars and documents.

**Anatomy.** `.hl-dropzone` (`data-drag`) > icon, text, `<small>` limits; `.hl-file` (`data-status="error"`) > `.hl-file__icon`, `.hl-file__body` (`__name`, `__meta` or Progress), action IconButton

**Variants and sizes.** Dropzone · compact Button-only · file rows: uploading, done, error.

**States.** Dropzone: rest, hover, drag-over (solid `brand` border on `brand-subtle`), disabled. File: uploading (Progress), done, error (`danger-text` border + reason + retry).

**Tokens.** `border-dashed`, `field-border`, `field-bg`, `brand`, `brand-subtle`, `radius-field-area`, `card-bg`, `card-border`, `radius-popover` (file row), `progress-fill`

**Direction (LTR / RTL).** Rows mirror; file names keep their own direction (`dir="auto"`).

**Accessibility.** The dropzone is a `<label>` for a real file input, reachable by keyboard; progress has `role="progressbar"`; errors are text, not colour.

**Don't.** Always state accepted types and size limit in the dropzone.

**React API.** `FileUpload`, `FileItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/FileUpload/preview.html`

### Rating

Five stars for showing or collecting a score.

**When to use.** Feedback forms, satisfaction scores, review lists.

**Anatomy.** `.hl-rating` > 5 × `button` (input) or `span` (read-only) with `data-on`, optional `.hl-rating__value`

**Variants and sizes.** Input or read-only; amber (default) or `.hl-rating--ink`.

**States.** Hover previews up to the pointed star; selected stars `warning`; empty `border-default`.

**Tokens.** `warning`, `border-default`, `text-primary`, `text-secondary`

**Direction (LTR / RTL).** Stars fill from inline-start.

**Accessibility.** Input form is a radio group ("1 star"…"5 stars"); read-only is `role="img"` with the score. Always show the number beside read-only stars.

**Don't.** Don't use half stars for input.

**React API.** `Rating` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Rating/preview.html`

### ChoiceCard

A large radio or checkbox option drawn as a card with title, description and a trailing value.

**When to use.** Choosing a plan, role, template or shipping method: 2–4 options that deserve a sentence each.

**Anatomy.** `label.hl-choice` > native `input`, `.hl-check__box`, `.hl-choice__body` (`__title`, `__desc`), `.hl-choice__end`

**Variants and sizes.** Radio (single) or checkbox (multi); stacked or in a Grid.

**States.** rest (`border-default`), hover (`border-strong`), checked (2px `selected-bg` outline + filled disc), focus, disabled.

**Tokens.** `card-bg`, `border-default`, `selected-bg`, `selected-text`, `radius-card`, `pad-card-compact`

**Direction (LTR / RTL).** Indicator at inline-start, trailing value at inline-end.

**Accessibility.** Native inputs inside a `<fieldset>` with a `<legend>`; the whole card is the label.

**Don't.** Don't put other interactive elements inside a choice card.

**React API.** `ChoiceCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ChoiceCard/preview.html`

### InputGroup

An input joined to a fixed prefix, suffix, Select or Button.

**When to use.** URLs with a fixed domain, amounts with a currency selector, search with a submit button.

**Anatomy.** `.hl-input-group` > `.hl-addon` | `.hl-input` | `.hl-btn` in any order

**Variants and sizes.** Text addon · Select addon · trailing Button.

**States.** The input keeps its states and rises above neighbours on focus.

**Tokens.** `radius-field`, `field-border`, `bg-sunken`, `text-secondary`

**Direction (LTR / RTL).** Outer corners are logical. A URL group is wrapped in `dir="ltr"` so the domain stays first.

**Accessibility.** The addon text is part of the field's accessible description (`aria-describedby`).

**Don't.** Max three parts.

**React API.** `InputGroup` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/InputGroup/preview.html`

### FormSection

A settings-page block: title and description in one column, fields in the other, closed by a hairline.

**When to use.** Long forms and settings pages. Stack several; end with one `.hl-form-actions` row.

**Anatomy.** `.hl-form-section` > text (`__title`, `__desc`) + `.hl-form-section__fields`; `.hl-form-actions`

**Variants and sizes.** Two columns (1fr / 2fr) on desktop, stacked below `bp-md`.

**States.** Dirty form: actions row becomes sticky at the bottom with "Unsaved changes".

**Tokens.** `space-8`, `border-subtle`, type `h4`, `body-sm`, `gap-inline`

**Direction (LTR / RTL).** Text column at inline-start; actions at inline-end with the confirming action last.

**Accessibility.** Each section is a `<fieldset>` or a region labelled by its title.

**Don't.** One Save per page, not per section, unless sections save independently.

**React API.** `FormSection`, `FormActions` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/FormSection/preview.html`

### InlineEdit

Text that turns into a field when clicked, with confirm and cancel.

**When to use.** Renaming a record in place: titles, labels, a single table cell.

**Anatomy.** `button.hl-inline-edit` (text + edit icon) ⇄ `.hl-inline-edit-form` (small Input + confirm + cancel IconButtons)

**Variants and sizes.** Text or number; any type style (inherits font).

**States.** read, hover (`bg-hover`, pencil appears), editing (focused Input), saving (Spinner in confirm), error (invalid Input + message).

**Tokens.** `bg-hover`, `radius-item`, Input tokens

**Direction (LTR / RTL).** Pencil and action buttons follow the text at inline-end.

**Accessibility.** The read state is a button labelled "Edit name"; Enter saves, Escape cancels and returns focus.

**Don't.** Don't use for multi-field edits (open a Drawer).

**React API.** `InlineEdit` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/InlineEdit/preview.html`

### SwatchPicker

A row of colour discs for choosing one colour.

**When to use.** Label and category colours, chart series colour, theme accent in panel settings.

**Anatomy.** `.hl-swatches` > `label.hl-swatch` (`--_c` = a colour token) > native radio + check

**Variants and sizes.** Any set of colour tokens; `.hl-swatch--light` switches the check to dark on light colours.

**States.** rest, hover, selected (check + double ring in `text-primary`), focus.

**Tokens.** `chart-1…5`, `brand`, `accent`, `text-primary`, `bg-surface`, `radius-full`

**Direction (LTR / RTL).** Order mirrors.

**Accessibility.** A radio group; every swatch has a colour name as its label.

**Don't.** Never offer colours outside the token set.

**React API.** `SwatchPicker` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/SwatchPicker/preview.html`

## Data display

### Card

A raised container that groups one topic: header, body, optional footer.

**When to use.** Boxed content inside pages, forms and dialogs: settings groups, record summaries, list containers. On a dashboard, use Tile in a BentoGrid instead. Inside a Tile, use the flat variant.

**Anatomy.** `.hl-card` > `.hl-card__header` (`__title`, `__desc`, actions), body, `.hl-card__footer`

**Variants and sizes.** `outline` (default: `card-bg` + `card-border`) · `.hl-card--flat` (no ground, no border, no padding: for cards nested in a Tile) · `.hl-card--sunken` · `.hl-card--elevated` (`shadow-md`) · `.hl-card--interactive` · `.hl-card--compact` (`pad-card-compact`).

**States.** Interactive: rest → hover (`shadow-card-hover`, `card-border-hover`, lifts `travel-xs`) → focus (`shadow-focus`) → pressed.

**Tokens.** `card-bg`, `card-border`, `card-border-hover`, `shadow-card`, `shadow-card-hover`, `radius-card`, `pad-card`, `pad-card-compact`, `travel-xs`, type `h4`

**Direction (LTR / RTL).** Header actions sit at inline-end; padding is symmetric.

**Accessibility.** An interactive card is one `<a>` or `<button>`; don't nest other interactive elements inside it.

**Don't.** Don't nest cards in cards. Don't combine border and shadow at rest. Never a coloured side stripe.

**React API.** `Card` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Card/preview.html`

### StatCard

One KPI: label, value and a delta badge; the hero size is the single big figure of a dashboard.

**When to use.** KPI rows at the top of a dashboard (3–4 across) and the headline number above a chart.

**Anatomy.** `.hl-stat` > `.hl-stat__label`, `.hl-stat__row` (`.hl-stat__value` + delta `.hl-badge`), `.hl-stat__meta`

**Variants and sizes.** Default (`stat`, 28px) · `.hl-stat--hero` (`display-xl`, centred, with a period caption). Place it in a Card or directly on a page; on a dashboard use StatTile.

**States.** Loading → Skeleton in place of value and badge. Delta up = `delta-up-bg` / `delta-up-text` (lime), delta down = `delta-down-bg` / `delta-down-text` (violet), neutral = default badge. Counts up on first view with `duration-slower`.

**Tokens.** type `stat` / `display-xl`, `text-secondary`, `accent` + `on-accent`, `brand` + `on-brand`, `space-2`

**Direction (LTR / RTL).** Value and badge keep DOM order (value first). Use locale digits and put the percent sign per locale (`+33%` / `٪۳۳+`); wrap raw Latin numbers in `dir="ltr"`.

**Accessibility.** The delta carries its sign in text (+ / −), never colour alone; add an `aria-label` such as "up 33 percent".

**Don't.** One hero stat per view. Don't colour the value itself.

**React API.** `StatCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/StatCard/preview.html`

### Badge

A small pill for status, counts and deltas.

**When to use.** Row status, nav counts, KPI deltas, tags on buttons ("CSV").

**Anatomy.** `.hl-badge` (+ optional `.hl-badge__dot` or small icon)

**Variants and sizes.** tone: neutral (default) · `brand` · `accent`/`success` · `warning` · `danger` · `info` · `inverse`. style: solid (default) · `.hl-badge--soft` (tint ground + `*-text`). size: md 22 · `sm` 18. `.hl-badge--count` centres a number.

**States.** Static. A count badge pops in with `ease-spring`.

**Tokens.** `badge-neutral-bg`, `badge-neutral-text`, `brand`/`on-brand`, `accent`/`on-accent`, `delta-up-*`, `delta-down-*`, `*-subtle`/`*-text`, `badge-height`, `radius-badge`, `scale-pop`, type `label-sm`

**Direction (LTR / RTL).** Dot or icon is at inline-start. Keep signs and digits in the locale.

**Accessibility.** Status never by colour alone: always a word, sign or icon. Decorative counts get `aria-label` ("12 pending requests").

**Don't.** Don't use solid lime or violet badges as buttons. No more than two badges side by side.

**React API.** `Badge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Badge/preview.html`

### Chip

A 32px selectable or removable pill for filters and multi-value input.

**When to use.** Filter bars above tables, selected values in a multi-select, quick presets.

**Anatomy.** `button.hl-chip[aria-pressed]` (+ icon, `.hl-chip__remove`)

**Variants and sizes.** Toggle chip (pressed = ink) · removable chip (× at inline-end) · with leading icon.

**States.** rest (`border-default`), hover (`bg-hover`), pressed (`bg-inverse`), focus, disabled.

**Tokens.** `bg-raised`, `border-default`, `bg-inverse`, `text-inverse`, `control-sm`, `radius-full`

**Direction (LTR / RTL).** The remove button is at inline-end.

**Accessibility.** Toggle chips are buttons with `aria-pressed`; the remove button has its own label ("Remove Windows").

**Don't.** Not a status indicator: that is Badge.

**React API.** `Chip` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Chip/preview.html`

### Avatar

A circle showing a person's photo or initials, with optional presence dot; stacks into a group.

**When to use.** User in Topbar and Sidebar footer, table cells, assignee lists.

**Anatomy.** `.hl-avatar` > `img` or initials, `.hl-avatar__status`; `.hl-avatar-group` to stack

**Variants and sizes.** size `xs` 24 · `sm` 32 · md 40 · `lg` 56. tone: brand tint (default) · `neutral` · `inverse` (for the "+3" overflow).

**States.** Presence: online (`success`), away (`warning`), offline (`border-strong`).

**Tokens.** `avatar-bg`, `avatar-text`, `bg-sunken`, `bg-inverse`, `radius-avatar`, `avatar-xs|sm|md|lg|xl`, halo in the colour of the surface behind (`bg-surface` by default)

**Direction (LTR / RTL).** Groups overlap toward inline-start (`margin-inline-start`); the status dot sits at inline-end. Persian initials use the first letters joined with ZWNJ.

**Accessibility.** `alt` with the person's name on images; initials avatars get `aria-label`. Presence is announced in text nearby.

**Don't.** Don't crop logos into avatars.

**React API.** `Avatar`, `AvatarGroup` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Avatar/preview.html`

### Table

A borderless data table: muted sortable headers, hairline row dividers, and a toolbar with count, search, filters and export.

**When to use.** Any list of records. Combine `.hl-toolbar` above and Pagination below.

**Anatomy.** `.hl-toolbar` (`__count`, search Input, `__spacer`, Buttons) + `.hl-table-wrap` > `table.hl-table` (`th` > `.hl-table__sort`, `td`, `.hl-table__cell`, `.hl-status`)

**Variants and sizes.** density: `.hl-table--compact` 44 · default 56 · `.hl-table--relaxed` 64. `.hl-table--sticky` pins the header. Cell helpers: `.is-num` (end-aligned), `.is-muted`.

**States.** Row: rest → hover (`table-row-hover`, drawn as a rounded band with `radius-item`) → selected `aria-selected` (`table-row-selected`). Header: unsorted / ascending / descending via `aria-sort`. Table: loading (Skeleton rows), empty (EmptyState in one full-width cell), error (Alert above). Rows never animate.

**Tokens.** `tile-bg` + `radius-tile` (the `.hl-table-card`), `row-height`, `table-border`, `table-header-text`, `table-row-hover`, `table-row-selected`, `radius-item`, `pad-cell-x`, type `body` / `table-header`

**Direction (LTR / RTL).** Columns mirror with direction (`text-align: start`); numbers are end-aligned. Machine names, IDs and codes stay `dir="ltr"` in mono. Dates use the locale calendar (Jalali for `fa`).

**Accessibility.** Real `<table>` with `<th scope="col">`, `aria-sort` on sorted headers, sort toggles are buttons, row checkboxes labelled per row. Wrap in a focusable scroll container when it overflows.

**Don't.** No zebra stripes, no vertical rules, no outer border. Don't truncate the identifying column.

**React API.** `DataTable`, `TableToolbar` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Table/preview.html`

### Progress

A rounded bar (`progress-height`) showing completion or share of a total.

**When to use.** Upload and task progress, quota usage, proportion bars in lists.

**Anatomy.** `.hl-progress` with `style="--_v: 64"` (0–100, unitless); optional `.hl-progress-row` (`__top` label + value)

**Variants and sizes.** tone: brand (default) · `ink` · `success` · `danger`. `.hl-progress--lg` = 10px.

**States.** Determinate: the value bar is full width and scaled with `scaleX(value / 100)` from the inline-start edge, transitioning `transform` over `duration-slow` (never `inline-size`). Indeterminate: Skeleton shimmer over the track (an allowed loop, only while loading).

**Tokens.** `progress-track`, `progress-fill`, `bg-inverse`, `chart-positive`, `danger`, `progress-height`, `radius-full`

**Direction (LTR / RTL).** `transform-origin` is `left` in LTR and `right` in RTL, so the bar grows from inline-start in both.

**Accessibility.** `role="progressbar"` + `aria-valuenow/min/max` and a visible or `aria-label` name.

**Don't.** Don't use it for values that can exceed 100%.

**React API.** `Progress` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Progress/preview.html`

### ChartCard

The hero time-series block: KPI row, headline value, a focused violet line over muted bars, markers, tooltip, range scrubber and period switch.

**When to use.** The main trend of a dashboard page. Any chart library can draw the plot (Recharts, visx, ECharts) as long as it reads the chart tokens.

**Anatomy.** `.hl-chart` > header (StatCards, hero stat, `.hl-legend`), `.hl-chart__plot` (svg: `.c-bar`, `.c-bar--on`, `.c-line`, `.c-line--muted`, `.c-dot`; overlays: `.hl-chart__marker`, `.hl-chart__tip`), `.hl-scrubber`, `.hl-chart__axis`, SegmentedControl

**Variants and sizes.** Line over bars (default) · line only · bars only. Up to five series: `chart-1` … `chart-5`; everything out of focus drops to `chart-bar-muted` / `chart-line-muted`.

**States.** Loading (Skeleton block), empty (EmptyState inside the plot), hover (tooltip + focus dot follow the pointer), range selected (bars in range take `chart-1` at `opacity-chart-range`), legend item pressed = that series in focus. First view: the line draws with `stroke-dashoffset` over `duration-slower` + `ease-standard`; all bars grow together from the baseline (`scaleY`) in the same `duration-slower`, no stagger.

**Tokens.** `chart-1…5`, `chart-bar-muted`, `chart-line-muted`, `chart-grid`, `opacity-chart-range`, `menu-bg` + `shadow-popover` + `radius-popover` (tooltip), `shadow-brand`, type `display-xl`, `caption`

**Direction (LTR / RTL).** Time runs left-to-right in both directions: wrap the plot, axis and scrubber in `dir="ltr"`, but let the header (stats, legend) and tooltip text follow the page direction. Axis labels use the locale calendar and digits.

**Accessibility.** `role="img"` + `aria-label` summarising the trend; offer the same data as a Table. Series differ by more than colour: focus line is 2px, comparison lines 1px, markers carry icons.

**Don't.** Never more than one focused series. No gradients under lines, no 3D, no legends inside the plot.

**React API.** `ChartCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ChartCard/preview.html`

### EmptyState

A centred message for a view with nothing to show, with a next step.

**When to use.** Empty tables and lists, zero search results, first-run pages, permission walls.

**Anatomy.** `.hl-empty` > `.hl-empty__icon`, `.hl-empty__title`, `.hl-empty__text`, `.hl-empty__actions`

**Variants and sizes.** First-use (primary action) · no-results (clear-filters action) · error (retry).

**States.** Static. Rises `travel-md` and fades in on first view (`duration-base`). The icon sits in a double ring (`ring-border` around a `disc-bg` disc).

**Tokens.** `ring-border`, `disc-bg`, `text-secondary`, type `h3`, `body`, `space-16`, `travel-md`

**Direction (LTR / RTL).** Centred, so direction only affects text shaping.

**Accessibility.** The title is a heading in document order; the icon is decorative (`aria-hidden`).

**Don't.** Don't blame the user ("You have no…"). Say what will appear here and how to add it.

**React API.** `EmptyState` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/EmptyState/preview.html`

### Skeleton

A shimmering placeholder in the shape of the content that is loading.

**When to use.** First load of cards, tables and charts when it takes more than 300ms. Under that, show nothing.

**Anatomy.** `.hl-skel` (line) · `.hl-skel--title` · `.hl-skel--circle` · `.hl-skel--block`; set `inline-size` inline

**Variants and sizes.** Line, title, circle, block.

**States.** Shimmer runs 1.4s linear while loading and stops the frame data arrives (an allowed loop); static under `prefers-reduced-motion`.

**Tokens.** `skeleton-base`, `skeleton-shine`, `radius-full`, `radius-card` (block)

**Direction (LTR / RTL).** Lay skeletons out with the same logical layout as the real content.

**Accessibility.** Container gets `aria-busy="true"`; skeletons are `aria-hidden`.

**Don't.** Don't use a spinner and a skeleton together.

**React API.** `Skeleton` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Skeleton/preview.html`

### List

Rows of leading visual, title, description and trailing meta or action.

**When to use.** Short collections where a Table is too heavy: recent items, members, devices, settings links.

**Anatomy.** `ul.hl-list` > `.hl-list__item` > leading (Avatar, icon, Checkbox), `.hl-list__body` (`__title`, `__desc`), `.hl-list__end`

**Variants and sizes.** Plain (hairline rows) · `.hl-list--card` (boxed) · `.hl-list--interactive` (hover rows) · link rows end with a chevron.

**States.** Row: rest, hover (`table-row-hover`), focus, selected. Loading = Skeleton rows; empty = EmptyState.

**Tokens.** `row-height`, `table-border`, `table-row-hover`, `card-bg`, `card-border`, `radius-card` (card list), `radius-item` (row band)

**Direction (LTR / RTL).** Leading at inline-start, trailing at inline-end; trailing chevrons take `.hl-icon--flip`.

**Accessibility.** `<ul>`/`<li>`; a whole-row link is one `<a>`; don't nest a second link inside it.

**Don't.** More than three columns of data per row means it is a Table.

**React API.** `List`, `ListItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/List/preview.html`

### DescriptionList

Label–value pairs for the details of one record.

**When to use.** Record detail pages and Drawers: a session, a device, an invoice.

**Anatomy.** `dl.hl-dl` > `dt` + `dd` pairs; `.hl-dl--stack` puts the label above the value

**Variants and sizes.** Two columns (default) · stacked (narrow Drawers) · values may hold Badges, CopyButtons, Links.

**States.** Static; a value may be InlineEdit.

**Tokens.** `table-border`, `text-muted`, `text-primary`, `space-3`, type `body`

**Direction (LTR / RTL).** Labels at inline-start. Machine values stay `dir="ltr"`.

**Accessibility.** Real `<dl>`, one `<dt>` per `<dd>`.

**Don't.** Don't use for comparing several records (Table).

**React API.** `DescriptionList` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DescriptionList/preview.html`

### Timeline

A vertical sequence of events with an icon disc, text and time.

**When to use.** Activity feeds, audit trails, order and request history.

**Anatomy.** `ol.hl-timeline` > `.hl-timeline__item` > `.hl-timeline__dot` (`--brand|success|danger|ink`) + `.hl-timeline__body` (text, `.hl-timeline__time`, optional `.hl-timeline__quote`)

**Variants and sizes.** Icon discs (default) · compact (8px dots) · grouped by day with a Divider label.

**States.** Static; new items fade down from the top with a 60ms stagger; "Load more" at the end.

**Tokens.** `border-subtle`, `bg-sunken`, `brand`, `success`, `danger`, `text-muted`, `radius-popover`

**Direction (LTR / RTL).** The rail is at inline-start (`inset-inline-start`). Times use the locale calendar.

**Accessibility.** An ordered list, newest first; times in `<time datetime>`.

**Don't.** Don't colour every dot: tone marks only state changes.

**React API.** `Timeline`, `TimelineItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Timeline/preview.html`

### Accordion

Stacked headings that expand to reveal their content.

**When to use.** FAQs, advanced settings, long detail pages with optional sections.

**Anatomy.** `.hl-accordion` > `details.hl-accordion__item` > `summary.hl-accordion__trigger` (text + chevron) + `.hl-accordion__panel`

**Variants and sizes.** Hairline list (default) · `.hl-accordion--card` (boxed items) · single-open or multi-open.

**States.** collapsed, hover (`brand-text` title), expanded (chevron 180°; the panel height animates through Base UI's `--accordion-panel-height` over `duration-base`, a documented layout animation), focus, disabled.

**Tokens.** `border-subtle`, `text-primary`, `text-secondary`, `brand-text`, `card-bg`, `radius-card`

**Direction (LTR / RTL).** Chevron at inline-end; it rotates, it does not mirror.

**Accessibility.** Base UI Accordion: each trigger is a button with `aria-expanded` + `aria-controls`; the heading level wraps the trigger.

**Don't.** Don't hide content users need on every visit.

**React API.** `Accordion`, `AccordionItem` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Accordion/preview.html`

### Kbd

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

Reference markup: `components/Kbd/preview.html`

### CodeBlock

Monospaced code or logs on a sunken ground, with a filename bar and copy; plus the inline code chip.

**When to use.** API examples, config snippets, log excerpts, raw payloads.

**Anatomy.** `.hl-code` > `.hl-code__head` (label + copy IconButton) + `pre`; token spans `.t-k` keyword, `.t-s` string, `.t-n` number, `.t-c` comment; inline `.hl-code-inline`

**Variants and sizes.** With or without header; wrapped or horizontally scrolling.

**States.** Copy button shows the CopyButton confirmed state.

**Tokens.** `code-bg`, `code-text`, `brand-text`, `success-text`, `info-text`, `text-muted`, `radius-card` (block), `radius-check` (inline), type `code`

**Direction (LTR / RTL).** Code is always LTR and left-aligned, in every locale.

**Accessibility.** `<pre><code>`; the scroll area is focusable; syntax colour is never the only cue.

**Don't.** Don't put prose in mono. Don't exceed ~20 visible lines without collapse.

**React API.** `CodeBlock`, `Code` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/CodeBlock/preview.html`

### UserCell

Avatar with a name and one line of meta, for table cells and lists.

**When to use.** Wherever a person appears in data: owner columns, assignees, approvers.

**Anatomy.** `.hl-user` > `.hl-avatar` + `.hl-user__text` (`__name`, `__meta`)

**Variants and sizes.** Avatar size sm (tables) or md (headers); meta may be role, email or team.

**States.** Static; may be wrapped in a Link or open a HoverCard.

**Tokens.** `avatar-bg`, `avatar-text`, `text-primary`, `text-muted`, `space-3`

**Direction (LTR / RTL).** Avatar at inline-start. Emails stay `dir="ltr"`.

**Accessibility.** The avatar is decorative when the name is present (`aria-hidden`).

**Don't.** Don't truncate the name before the meta.

**React API.** `UserCell` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/UserCell/preview.html`

### Comment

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

Reference markup: `components/Comment/preview.html`

### KanbanBoard

Columns of draggable cards for work that moves through stages.

**When to use.** Request queues, ticket boards, pipelines with 3–6 stages.

**Anatomy.** `.hl-kanban` > `.hl-kanban__col` (`.hl-kanban__head`, `.hl-kcard`…, `.hl-kanban__drop`); `.hl-kcard` > Badge, `.hl-kcard__title`, `.hl-kcard__foot`

**Variants and sizes.** Card with tag, title, meta and assignee; column with count and add button.

**States.** Card: rest, hover (`shadow-card-hover`), dragging (`shadow-popover`, 2° tilt), drop target (dashed placeholder). Columns scroll independently.

**Tokens.** `bg-sunken` (column), `card-bg`, `card-border`, `radius-card` (column), `radius-popover` (card), `shadow-card-hover`, `shadow-popover`, `border-dashed`

**Direction (LTR / RTL).** Columns flow from inline-start; the horizontal scroll starts at the start edge.

**Accessibility.** Every drag has a keyboard path (Space to lift, arrows to move, Space to drop) and a "Move to…" menu; moves are announced.

**Don't.** More than six columns needs a different view (Table with a status column).

**React API.** `KanbanBoard`, `KanbanColumn`, `KanbanCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/KanbanBoard/preview.html`

### PricingCard

A plan card: name, price, feature list and one action; the featured plan inverts to ink with a lime action.

**When to use.** Billing and upgrade pages, 2–4 plans in a Grid.

**Anatomy.** `.hl-plan` (`--featured`) > `.hl-plan__name` (+ Badge), `.hl-plan__price` (+ `<small>` period), `.hl-plan__list`, Button

**Variants and sizes.** Default · featured (one per set).

**States.** Current plan: Button becomes disabled "Current plan". Billing period switch is a SegmentedControl above the set.

**Tokens.** `card-bg`, `card-border`, `bg-inverse`, `text-inverse`, `accent`, `on-accent`, `radius-overlay`, `pad-card`, type `display-md`

**Direction (LTR / RTL).** Prices use locale digits and currency placement; no tracking on Persian prices.

**Accessibility.** The plan name is a heading; the price is read with its period.

**Don't.** Only one featured plan. Don't hide the price behind a toggle default.

**React API.** `PricingCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/PricingCard/preview.html`

### StatusDot

An 8px dot with a word, the quietest way to show state.

**When to use.** Dense tables and lists where a Badge per row is too loud; live/online indicators.

**Anatomy.** `.hl-dot` (`--success|warning|danger|info|brand`, `--pulse`) + text

**Variants and sizes.** Tones; `--pulse` with `data-live="true"` for a live state.

**States.** Static. `--pulse` loops only while `data-live="true"` (an allowed loop: the state is live); remove the attribute and it stops. Static under reduced motion.

**Tokens.** `chart-positive`, `warning`, `danger`, `info`, `brand`, `border-strong`

**Direction (LTR / RTL).** Dot at inline-start.

**Accessibility.** Always paired with text; the dot is decorative.

**Don't.** Never a dot alone.

**React API.** `StatusDot` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/StatusDot/preview.html`

### ProgressRing

Circular progress with the value in the centre.

**When to use.** Compact completion in cards and table cells: quota, coverage, score.

**Anatomy.** `.hl-ring` (`--_v` 0–100; `--sm|lg`; `--ink|success|danger`) > svg (track + value circle, `pathLength="100"`) + label

**Variants and sizes.** Sizes 40 / 64 / 96; tones.

**States.** Value eases to its new length over `duration-slower` (`stroke-dashoffset`). Indeterminate rotates while loading (an allowed loop).

**Tokens.** `progress-track`, `progress-fill`, `bg-inverse`, `chart-positive`, `danger`

**Direction (LTR / RTL).** Fills clockwise from 12 o'clock in both directions; the label uses locale digits.

**Accessibility.** `role="progressbar"` with value attributes, or `role="img"` with the value as label when static.

**Don't.** Don't use below 40px with a label.

**React API.** `ProgressRing` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ProgressRing/preview.html`

### RankList

A ranked list where each row's tinted bar shows its share.

**When to use.** Top-N breakdowns beside a chart: top applications, pages, countries, users.

**Anatomy.** `ol.hl-rank` (`--neutral`) > `.hl-rank__item` (`--_v` share 0–100, unitless) > label + value

**Variants and sizes.** Violet tint (default) or neutral; 5–8 rows with "View all".

**States.** Row hover lifts the tint to `bg-hover`. On first view the share bars grow from inline-start with `scaleX` (`duration-slow`), staggered by `stagger-step`.

**Tokens.** `brand-subtle`, `bg-sunken`, `radius-item`, `menu-item-height`

**Direction (LTR / RTL).** Bars are scaled from `transform-origin: left` in LTR and `right` in RTL; values sit at inline-end.

**Accessibility.** An ordered list; the value is text, the bar is decorative.

**Don't.** Sort descending; don't mix units.

**React API.** `RankList` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/RankList/preview.html`

### ProfileHeader

The top of a person or entity page: large avatar, name with status, meta row and actions.

**When to use.** User, customer, device and organisation detail pages.

**Anatomy.** `.hl-profile` > Avatar (xl), `.hl-profile__text` (`__name` + Badge, `__meta` items with icons), `.hl-profile__actions`

**Variants and sizes.** With Tabs directly underneath (use `.hl-page-header--plain` spacing).

**States.** Static; wraps to a column below `bp-md`.

**Tokens.** `avatar-xl`, `avatar-bg`, type `h2` (Persian `fa-h2`), `text-secondary`, `gap-inline`

**Direction (LTR / RTL).** Avatar at inline-start, actions at inline-end. Emails stay LTR.

**Accessibility.** The name is the page `<h1>`.

**Don't.** Max two actions plus a "more" menu.

**React API.** `ProfileHeader` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ProfileHeader/preview.html`

## Feedback

### Alert

An inline message on a tinted ground with icon, title, text and optional actions.

**When to use.** Page- or section-level information that should stay visible: a failed sync, a pending approval, a policy notice.

**Anatomy.** `.hl-alert` > `.hl-icon`, `.hl-alert__body` (`__title`, `__text`, `__actions`), dismiss IconButton

**Variants and sizes.** tone: neutral (default) · `info` · `success` · `warning` · `danger` · `brand`.

**States.** Static. Dismiss: the alert fades out (`duration-fast`), then its `.hl-collapse` wrapper closes with `grid-template-rows: 1fr → 0fr` (`duration-base`) and it is removed: a documented layout animation (MOTION.md rule 1).

**Tokens.** `*-subtle` ground, `*-text` icon in a `bg-raised` disc, `text-primary` title, `text-secondary` body, `radius-popover`, `space-4`

**Direction (LTR / RTL).** Icon at inline-start, dismiss at inline-end.

**Accessibility.** `role="alert"` for errors that need attention, `role="status"` otherwise. Each tone has its own icon, so meaning never rests on colour.

**Don't.** No coloured side stripe. Don't stack more than two alerts; summarise.

**React API.** `Alert` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Alert/preview.html`

### Toast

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

Reference markup: `components/Toast/preview.html`

### Tooltip

A small ink label that names a control on hover or focus.

**When to use.** Icon-only buttons, collapsed sidebar items, truncated text, keyboard shortcuts.

**Anatomy.** `.hl-tooltip` (+ `<kbd>`), positioned by a floating library

**Variants and sizes.** Plain · with shortcut.

**States.** Opens after 400ms hover or immediately on focus; fades and shifts `travel-sm` from its side (`duration-fast`) via `data-starting-style` / `data-ending-style`. Closes on Escape.

**Tokens.** `tooltip-bg`, `tooltip-text`, `radius-tooltip`, `z-tooltip`, `travel-sm`, type `label-sm`

**Direction (LTR / RTL).** Placement uses logical sides (`start` / `end`); a collapsed sidebar's tooltips open toward inline-end.

**Accessibility.** `role="tooltip"` linked by `aria-describedby`, or the same text as `aria-label`. Never put interactive content inside.

**Don't.** No essential information only in a tooltip. No tooltips on disabled buttons without a focusable wrapper.

**React API.** `Tooltip` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Tooltip/preview.html`

### Banner

A full-width strip above the shell for product-wide announcements and system state.

**When to use.** Maintenance windows, trial ending, degraded service, a new release. Page-level messages are Alerts.

**Anatomy.** `.hl-banner` (`--brand|accent|warning|danger`, `--inset`) > icon, `.hl-banner__text` (+ link), dismiss IconButton

**Variants and sizes.** Ink (default) · tones · `--inset` (rounded, inside the content column).

**States.** Static. Dismiss uses the same fade-then-collapse as Alert (`.hl-collapse`), and the dismissal is remembered.

**Tokens.** `bg-inverse`, `text-inverse`, `brand`, `accent`, `warning`, `danger`, `on-*`, `radius-popover` (inset), `pad-page-x`

**Direction (LTR / RTL).** Text centred; dismiss at inline-end.

**Accessibility.** `role="status"` (or `alert` for outages); the link is real text, the dismiss button is labelled.

**Don't.** One banner at a time. Never for marketing inside a work panel more than once.

**React API.** `Banner` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Banner/preview.html`

### Spinner

An indeterminate ring (or three dots) that says work is in progress.

**When to use.** Inside Buttons, at the end of a Combobox, in a LoadingOverlay; dots for "typing"/streaming.

**Anatomy.** `i.hl-spinner` (`--lg`, `--brand`) · `.hl-loading` (spinner + text) · `.hl-dots` > 3 × `i`

**Variants and sizes.** 16px (in controls) · 32px (overlays) · dots.

**States.** Spins at 0.7s linear while loading (an allowed loop); static ring under reduced motion. Dots bounce while generating or streaming (an allowed loop) and stop when it ends.

**Tokens.** `brand`, `text-secondary`, `radius-full`

**Direction (LTR / RTL).** Rotation direction does not change with direction.

**Accessibility.** `role="status"` with visible or `aria-label` text ("Loading sessions").

**Don't.** Over one second of content loading: use Skeleton instead. Never a full-page spinner.

**React API.** `Spinner` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Spinner/preview.html`

### LoadingOverlay

Dims a region that is refreshing and centres a Spinner over it.

**When to use.** Re-fetching a card, table or chart that already shows data (filter change, pagination).

**Anatomy.** `.hl-loading-overlay` > content (dimmed) + `.hl-loading-overlay__veil` (Spinner + optional text)

**Variants and sizes.** With or without text.

**States.** Appears only after 300ms; content stays in place at `opacity-loading`.

**Tokens.** `opacity-loading`, `brand`

**Direction (LTR / RTL).** Symmetric.

**Accessibility.** Region gets `aria-busy="true"`; focus stays where it was.

**Don't.** Not for first load (Skeleton) and not for the whole page.

**React API.** `LoadingOverlay` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/LoadingOverlay/preview.html`

### ErrorState

A full-page message for 404, 403, 500 and offline, with a big code and a way out.

**When to use.** Route-level errors inside the shell (the Sidebar stays) or on a bare page.

**Anatomy.** `.hl-error` > `.hl-error__code`, `.hl-error__title`, `.hl-error__text`, `.hl-error__actions`

**Variants and sizes.** 404 not found · 403 no access (request-access action) · 500 (retry + status link) · offline.

**States.** Retry shows Button `loading`.

**Tokens.** type `display-xl`+, `h2` (Persian `fa-h2`), `brand`, `text-secondary`, `space-16`

**Direction (LTR / RTL).** Centred; the code is shown in Latin digits in both locales.

**Accessibility.** The title is the page `<h1>`; the code is decorative next to it.

**Don't.** No jokes, no blame, no stack traces. Say what happened and what to do.

**React API.** `ErrorState` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/ErrorState/preview.html`

### OnboardingChecklist

A card that lists setup steps with progress and one clear next action.

**When to use.** First days in a new workspace, shown on the dashboard until complete or dismissed.

**Anatomy.** Card > header (title, count, ProgressRing sm) + `ul.hl-checklist` > `.hl-checklist__item` (`data-done`, `aria-current="step"`) > `.hl-checklist__mark`, `.hl-checklist__body`, action

**Variants and sizes.** 3–6 steps; dismissible.

**States.** todo, current (`bg-sunken` row with the action Button), done (lime check, struck title). Completing a step pops the check with `ease-spring`; at 100% the card fades out (`duration-base`) and a Toast confirms.

**Tokens.** `success`, `on-success`, `border-strong`, `bg-sunken`, `progress-fill`, `radius-popover`

**Direction (LTR / RTL).** Marks at inline-start, action at inline-end.

**Accessibility.** A list; done state is text ("completed") for screen readers, not only the strike-through.

**Don't.** Don't block the panel behind it.

**React API.** `OnboardingChecklist` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/OnboardingChecklist/preview.html`

## Overlay

### Modal

A centred dialog over a scrim for a short, focused task or a confirmation.

**When to use.** Confirming destructive actions, short forms (≤ 5 fields), choices that block the page. Longer tasks go in a Drawer or a page.

**Anatomy.** `.hl-overlay` > `.hl-modal` > `.hl-modal__header` (`__title`, `__desc`, close), `.hl-modal__body`, `.hl-modal__footer`

**Variants and sizes.** size `sm` 400 · md 480 (`modal-width`) · `lg` 640. Destructive confirm uses a `danger` Button.

**States.** Enter: scrim fades (`duration-base`); dialog scales 0.96 → 1 and fades (`duration-slow`, `ease-enter`) via `data-starting-style`. Exit via `data-ending-style` (`duration-base`, `ease-exit`). Body scroll locked; body scrolls inside when tall.

**Tokens.** `bg-overlay`, `overlay-surface`, `shadow-overlay`, `radius-overlay`, `pad-overlay`, `modal-width`, `z-overlay`, `z-modal`, type `h3`

**Direction (LTR / RTL).** Footer actions sit at inline-end with the confirming action last in reading order; the close button is at inline-end of the header.

**Accessibility.** Base UI Dialog: labelled by its title, focus trapped, Escape and scrim click close, focus returns to the trigger. Destructive confirmations use ConfirmDialog (Base UI AlertDialog).

**Don't.** Never open a modal from a modal. Don't use for success messages (Toast).

**React API.** `Modal` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Modal/preview.html`

### Drawer

A panel that slides in from the inline-end edge for filters, details and longer forms; also the mobile form of the Sidebar.

**When to use.** Record details beside a table, filter panels, create/edit forms too long for a Modal.

**Anatomy.** `.hl-overlay` + `.hl-drawer` > `.hl-drawer__header`, `.hl-drawer__body`, `.hl-drawer__footer`

**Variants and sizes.** Opens from inline-end (default) or `data-side="start"` (the Sidebar below `bp-lg`). Width `drawer-width`; full width below `bp-sm`. It floats `gap-bento` from the viewport edges with `radius-overlay` on all corners.

**States.** Enter: slides in from its edge (x multiplied by `--hl-dir`) over `duration-slow`, `ease-enter`; exit `duration-base`, `ease-exit`, via `data-starting-style` / `data-ending-style`. Body scrolls; header and footer stay fixed.

**Tokens.** `overlay-surface`, `shadow-overlay`, `radius-overlay`, `gap-bento`, `border-subtle`, `pad-overlay`, `drawer-width`, `z-modal`

**Direction (LTR / RTL).** Anchored with `inset-inline-end`, so it opens from the right in LTR and from the left in RTL; the slide animation must read the direction (`xPercent: dir === 'rtl' ? -100 : 100`).

**Accessibility.** Base UI Drawer: `role="dialog"`, focus trap, Escape, focus return. Set `swipeDirection` from the side and the direction: an inline-end drawer swipes `right` in LTR and `left` in RTL.

**Don't.** Don't cover more than half the viewport on desktop.

**React API.** `Drawer` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Drawer/preview.html`

### DropdownMenu

A floating list of actions opened from a button.

**When to use.** Row actions, the user menu, "more" overflow, export options.

**Anatomy.** `.hl-menu` > `.hl-menu__label`, `.hl-menu__item` (icon, text, `.hl-menu__end` shortcut/chevron), `.hl-menu__sep`; `.hl-menu__item--danger`

**Variants and sizes.** With icons, with shortcuts, with checkable items (`aria-checked`), with a destructive item last after a separator.

**States.** Item: rest, highlighted by pointer or keyboard (`data-highlighted`, `menu-item-hover`), checked (600), disabled (`text-disabled`), danger highlighted (`danger-subtle`). The menu scales from 0.96 and fades from `--transform-origin` (`duration-base`, `ease-enter`) via `data-starting-style`.

**Tokens.** `menu-bg`, `menu-border`, `menu-item-hover`, `shadow-popover`, `radius-popover` (menu), `radius-item` (item), `pad-menu`, `menu-item-height`, `z-dropdown`

**Direction (LTR / RTL).** Aligns to the trigger's inline-end by default for row actions; submenu chevrons flip and submenus open toward inline-end.

**Accessibility.** Base UI Menu: `role="menu"` / `menuitem`, arrow keys, type-ahead, Escape closes and returns focus.

**Don't.** Not for choosing a form value (Select). Max ~9 items; group with labels.

**React API.** `DropdownMenu` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DropdownMenu/preview.html`

### Popover

A floating panel anchored to a trigger, for a little extra content or a small form.

**When to use.** Quick edits, filter options, help text with an action. Lists of actions are a DropdownMenu.

**Anatomy.** `.hl-popover` > `.hl-popover__title`, `.hl-popover__text` or fields, `.hl-popover__actions`

**Variants and sizes.** Informational · with form fields · with actions.

**States.** Opens on click; scales from 0.96 and fades from `--transform-origin` (`duration-base`, `ease-enter`) via `data-starting-style`; closes on outside click and Escape.

**Tokens.** `popover-width`, `menu-bg`, `menu-border`, `radius-popover`, `shadow-popover`, `z-dropdown`

**Direction (LTR / RTL).** Placement uses logical sides; actions at inline-end.

**Accessibility.** Base UI Popover: a non-modal dialog labelled by its title; focus moves in and returns to the trigger.

**Don't.** Not on hover for interactive content. Don't stack popovers.

**React API.** `Popover` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Popover/preview.html`

### HoverCard

A preview card that appears when pointing at a person or record link.

**When to use.** Peeking at a user, computer or request from a table without leaving the page.

**Anatomy.** `.hl-popover` > UserCell (md Avatar), `.hl-popover__text`, `.hl-popover__stats`, optional action

**Variants and sizes.** Person · record.

**States.** Opens after 500ms hover or on focus; closes 200ms after leaving; fades and shifts `travel-sm` (Base UI PreviewCard).

**Tokens.** Popover tokens (`radius-popover`, `shadow-popover`, `menu-bg`) + `avatar-bg`, `text-muted`

**Direction (LTR / RTL).** Mirrors; emails stay LTR.

**Accessibility.** Supplementary only: everything in it is reachable on the linked page. Opens on focus too.

**Don't.** No forms or destructive actions inside.

**React API.** `HoverCard` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/HoverCard/preview.html`

### Coachmark

An ink popover that points at a feature during a product tour.

**When to use.** First-run tours of 3–5 steps and announcing one new feature.

**Anatomy.** `.hl-popover.hl-coach` > title, text, `.hl-coach__foot` (`.hl-coach__dots`, Skip, Next)

**Variants and sizes.** Tour step (dots + Skip/Next) · single tip (Got it).

**States.** The target gets a `shadow-focus` ring; steps cross-fade and the card glides to the next target (`duration-slow`).

**Tokens.** `bg-inverse`, `text-inverse`, `bg-surface`, `radius-popover`, `shadow-popover`

**Direction (LTR / RTL).** Mirrors; Next arrows flip.

**Accessibility.** Non-modal dialog; Escape ends the tour; progress is announced ("Step 2 of 4").

**Don't.** Never auto-start a tour on every visit.

**React API.** `Coachmark`, `Tour` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Coachmark/preview.html`

### BottomSheet

A panel that rises from the bottom edge on small screens, replacing menus, popovers and small dialogs.

**When to use.** Below `bp-sm`: row actions, filters, pickers, confirmations.

**Anatomy.** `.hl-overlay` > `.hl-sheet` > `.hl-sheet__grabber`, `.hl-sheet__title`, content or `.hl-sheet__actions` (`.hl-menu__item` at `touch-min`), Cancel

**Variants and sizes.** Action list · form · half/full height through Base UI Drawer `snapPoints` (e.g. `[0.5, 1]`).

**States.** Enter: `translateY(100%) → 0` (`duration-slow`, `ease-enter`) via `data-starting-style`; swipe down to dismiss (Base UI Drawer, `swipeDirection="down"`).

**Tokens.** `overlay-surface`, `radius-overlay` (top corners), `shadow-overlay`, `sheet-max`, `touch-min`, `pad-overlay`

**Direction (LTR / RTL).** Content mirrors; the sheet itself is centred.

**Accessibility.** Modal dialog rules; the grabber is decorative and there is always a visible Cancel.

**Don't.** Don't use on desktop: use DropdownMenu, Popover or Modal.

**React API.** `BottomSheet` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/BottomSheet/preview.html`

### ConfirmDialog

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

Reference markup: `components/ConfirmDialog/preview.html`

### NotificationPanel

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

Reference markup: `components/NotificationPanel/preview.html`

## Charts

### Sparkline

A word-sized line chart with no axes, ending in a dot at the latest value.

**When to use.** Trend at a glance inside StatCards, table cells and list rows.

**Anatomy.** `svg.hl-spark` (`--lg`) > `path.v-s1|v-spos|v-sneg|v-smuted` + end `circle`

**Variants and sizes.** 96×28 (default) · 160×40. Tone: series colour, positive, negative, muted.

**States.** Draws in once over `duration-slower` (`stroke-dashoffset`); no hover.

**Tokens.** `chart-1`, `chart-positive`, `chart-negative`, `chart-line-muted`, `border-thick`

**Direction (LTR / RTL).** Time runs left-to-right in every locale: keep the svg `dir="ltr"`.

**Accessibility.** Decorative (`aria-hidden`) when the number and delta are beside it; otherwise `role="img"` with a one-line summary.

**Don't.** No fills, gradients or axes. Never the only carrier of the value.

**React API.** `Sparkline` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Sparkline/preview.html`

### BarChart

Vertical bars for comparing categories or periods; the focused bar is violet, the rest are muted.

**When to use.** Counts per month, per team, per status. For share of a whole use DonutChart; for rank use RankList.

**Anatomy.** `.hl-viz` > `svg` (`rect.v-1…v-5|v-muted`, `path.v-grid`, `text`) + `.hl-viz-legend`; wrap in a Card with a SectionHeader

**Variants and sizes.** Single series · grouped (two series, shown) · stacked · horizontal for long labels.

**States.** Hover: that group gets the series colour, others `chart-bar-muted`, a tooltip follows. Loading: Skeleton block. First view: all bars grow together from the baseline (`scaleY`, `duration-slower`, no stagger).

**Tokens.** `chart-1…5`, `chart-bar-muted`, `chart-grid`, `text-muted`, tooltip = `menu-bg` + `shadow-popover` + `radius-popover`, type `caption`

**Direction (LTR / RTL).** Time-based bar charts stay LTR. Categorical ones may mirror (first category at inline-start) with the value axis on the start side.

**Accessibility.** `role="img"` + summary label, plus the same data as a Table ("View as table"). Series differ in lightness as well as hue.

**Don't.** Bars start at zero. Max five series. No 3D, no gradients.

**React API.** `BarChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/BarChart/preview.html`

### LineChart

Lines over time for up to five series, with a dashed line for the previous period.

**When to use.** Trends and comparisons over time when the hero ChartCard is too much: card-sized charts in a Grid.

**Anatomy.** `.hl-viz` > `svg` (`path.v-s1…v-s5`, `.v-smuted.v-dash`, `.v-grid`, `text`) + `.hl-viz-legend`

**Variants and sizes.** Smooth (default) or straight segments; with previous-period dashed line; with end labels instead of a legend when there is room.

**States.** Hover: vertical guide + dots on each series + tooltip listing values. Legend items toggle series (`aria-pressed`). Lines draw in over `duration-slower`.

**Tokens.** `chart-1…5`, `chart-line-muted`, `chart-grid`, `border-thick`, `text-muted`

**Direction (LTR / RTL).** Always LTR for time; legend and titles follow the page direction.

**Accessibility.** `role="img"` with a trend summary and a table alternative. The comparison line is dashed, not just lighter.

**Don't.** No area fills or gradients. Don't smooth data that has real spikes users must see.

**React API.** `LineChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/LineChart/preview.html`

### DonutChart

A ring split into up to five parts, with the total in the centre and a value legend beside it.

**When to use.** Share of a whole with few parts: by OS, by status, by plan.

**Anatomy.** `.hl-donut` > `svg` (one `circle` per part: `stroke-dasharray` on `pathLength="100"`) + `.hl-donut__center`; `.hl-viz-legend--stack` lists parts with values

**Variants and sizes.** 168px (default); thinner ring for small cards. Remainder grouped as "Other" in `chart-bar-muted`.

**States.** Hover a part or its legend row: others fade to 40%, the centre shows that part's value.

**Tokens.** `chart-1…5`, `chart-bar-muted`, type `stat`, `caption`

**Direction (LTR / RTL).** The ring always starts at 12 o'clock, clockwise; the legend mirrors and sits at inline-end.

**Accessibility.** `role="img"` with the parts read out; the legend is a real list with values, so the ring is never the only source.

**Don't.** More than five parts: use RankList. Never a pie with labels on slices.

**React API.** `DonutChart` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/DonutChart/preview.html`

### Gauge

A half-ring that shows one value against a range, with the number underneath.

**When to use.** A single score or utilisation with a known maximum: compliance, capacity, SLA.

**Anatomy.** `.hl-gauge` > `svg` (track `path.v-track` + value `path` with `pathLength="100"`) + `.hl-gauge__value`

**Variants and sizes.** Tone follows thresholds: `chart-1` normal, `warning`, `danger`; always with a word for the state.

**States.** Value sweeps in over `duration-slower`.

**Tokens.** `progress-track`, `chart-1`, `warning`, `danger`, type `display-md`

**Direction (LTR / RTL).** The arc fills left-to-right in both directions (it reads as a dial, not as text).

**Accessibility.** `role="meter"` with `aria-valuenow/min/max` and `aria-valuetext` ("84 percent, healthy").

**Don't.** Don't use several gauges side by side to compare: use bars.

**React API.** `Gauge` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Gauge/preview.html`

### Heatmap

A grid of cells whose tint shows intensity across two dimensions.

**When to use.** Activity by weekday × hour, usage calendars, cohort tables.

**Anatomy.** `.hl-heat` > `.hl-heat__grid` (row label + `i.hl-heat__cell[data-l="0-5"]`…, hour labels) + `.hl-heat__scale`

**Variants and sizes.** Day × hour (shown) · calendar year (53 × 7) · matrix with values in cells.

**States.** Hover: cell gets a 2px `text-primary` outline and a tooltip with the exact value.

**Tokens.** `chart-seq-1…5`, `bg-sunken`, `text-muted`

**Direction (LTR / RTL).** Hours run left-to-right; day labels may be localised.

**Accessibility.** `role="img"` with a summary; exact values reachable in a table. Steps differ in lightness, so it survives greyscale.

**Don't.** Max six steps. Don't use two hues.

**React API.** `Heatmap` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.

Reference markup: `components/Heatmap/preview.html`

---

# Part 6 — index.d.ts

```ts
/**
 * Diako UI — React 19 component contracts (documentation and the shape of the shipped .d.ts).
 * Conventions:
 * - `ref` is an ordinary prop (React 19): components are plain functions that accept `ref`, `className`,
 *   and spread the remaining native props on their root element.
 * - Polymorphism uses Base UI's `render` prop (`RenderProp` below), never a child-cloning Slot prop.
 * - Variants are string-literal unions (`variant`, `size`, `tone`). No enums, no namespaces, no other
 *   TypeScript-only runtime constructs, so the generated JavaScript build has the same API.
 * - Styling comes from tokens only (see DESIGN.md and tokens.json).
 */
import * as React from "react";

/** Base UI's render prop: replace the rendered element, keeping Diako's props, state and styles.
 *  `<Button render={<a href="/reports" />}>Reports</Button>` or `render={(props) => <RouterLink {...props} to="/" />}`. */
export type RenderProp<State = Record<string, unknown>> =
  | React.ReactElement
  | ((props: React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }, state: State) => React.ReactElement);

type Size = "sm" | "md" | "lg";
type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
type Dir = "ltr" | "rtl";

/* ── Layout ── */
export interface AppShellProps { /** Sidebar element (use <Sidebar>). */ sidebar: React.ReactNode; /** Topbar element. */ topbar?: React.ReactNode;
  /** "start" follows the document direction (left in LTR, right in RTL). "end" forces the opposite side. */ sidebarSide?: "start" | "end";
  /** "inset" floats the content on a rounded panel over bg-canvas. */ variant?: "flush" | "inset"; children: React.ReactNode; /** A <BottomNav>, shown below bp-sm for the 3–5 top-level destinations. */ bottomNav?: React.ReactNode; /** Names the mobile navigation drawer. Default "Menu". */ menuLabel?: string; /** Text of the skip link, the first focusable element. Default "Skip to content". */ skipLabel?: string; className?: string; }
export interface SidebarProps { /** Brand slot (logo + name). */ brand?: React.ReactNode; /** Icon-only rail when true. */ collapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void;
  /** Footer slot (user card). */ footer?: React.ReactNode; "aria-label": string; children: React.ReactNode; /** Names the collapse toggle. Default "Collapse sidebar" / "Expand sidebar". */ toggleLabel?: (collapsed: boolean) => string; className?: string; }
export interface SidebarSectionProps { /** Overline label; hidden when collapsed. */ label?: string; children: React.ReactNode; }
export interface NavItemProps { href?: string; icon?: React.ReactNode; label: string; /** Marks the current page (aria-current). */ active?: boolean; /** Count or status at inline-end. */ badge?: React.ReactNode;
  disabled?: boolean; /** Nested items; renders a collapsible group. */ children?: React.ReactNode; defaultOpen?: boolean; /** Your router's link, e.g. <NavLink to="/orders" />; href, classes and aria are merged in. */ render?: React.ReactElement; onClick?: (event: React.MouseEvent<HTMLElement>) => void; }
export interface TopbarProps { /** inline-start slot: sidebar toggle, search or breadcrumb. */ start?: React.ReactNode; /** inline-end slot: context switcher, icon buttons, avatar. */ end?: React.ReactNode; sticky?: boolean; /** While sticky, content under the bar fades into the page colour. Default true. */ scrim?: boolean; /** Names the landmark when a page has more than one header. */ "aria-label"?: string; className?: string; }
/** The pill only: pass it as a DropdownMenu trigger; the menu holds the options. */
export interface ContextSwitcherProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> { /** The workspace or product mark, shown in a small disc. */ icon?: React.ReactNode; label: string; }
export interface PageHeaderProps { title: string; description?: React.ReactNode; breadcrumb?: React.ReactNode; /** Buttons at inline-end; at most one primary. */ actions?: React.ReactNode; /** Drop the bottom hairline (when Tabs follow). */ plain?: boolean; className?: string; }

/* ── Actions ── */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "brand" | "secondary" | "soft" | "ghost" | "danger" | "link"; size?: Size;
  leadingIcon?: React.ReactNode; trailingIcon?: React.ReactNode; /** Shows a spinner, keeps width, sets aria-busy. */ loading?: boolean; /** Fill the row. */ block?: boolean; /** Corner shape; default follows radius-control. */ radius?: "default" | "full" | "md" | "sm" | "none";
  /** Render as another element or component, e.g. a router link. */ render?: RenderProp<{ disabled: boolean; loading: boolean }>; /** Opt-in GSAP magnetic hover; off under reduced motion. */ magnetic?: boolean; }
export interface IconButtonProps extends Omit<ButtonProps, "leadingIcon" | "trailingIcon" | "block" | "children"> { icon: React.ReactNode; /** Required accessible name; also the tooltip text. */ "aria-label": string; /** Unread dot. */ dot?: boolean; /** Show the label as a Tooltip on hover and focus. Default true. */ tooltip?: boolean; tooltipSide?: TooltipProps["side"]; /** Hover delay before the tooltip opens, in ms (default 400). */ tooltipDelay?: number; }
export interface SegmentedControlProps<T extends string = string> { options: { value: T; label: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }[]; value: T; onChange: (value: T) => void; /** Drop the sunken track. */ plain?: boolean; /** sm 32 (default) · md 40 · lg 48. */ size?: "sm" | "md" | "lg"; fullWidth?: boolean; tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; disabled?: boolean; "aria-label": string; className?: string; }

/* ── Navigation ── */
export interface TabsProps { /** underline · pill · solid (sunken track) · bordered (outlined track). */ variant?: "underline" | "pill" | "solid" | "bordered"; size?: "sm" | "md" | "lg"; /** Tabs share the row equally. */ fullWidth?: boolean; /** Active pill colour. */ tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; children: React.ReactNode; className?: string; }
export interface TabProps { value: string; /** Icon before the label. */ icon?: React.ReactNode; badge?: React.ReactNode; disabled?: boolean; children: React.ReactNode; }
export interface BreadcrumbProps { items: { label: string; href?: string; icon?: React.ReactNode }[]; /** Collapse the middle beyond this many items. */ maxItems?: number; /** Renders a link through your router, e.g. (item) => <RouterLink to={item.href} />. */ renderLink?: (item: BreadcrumbItem) => React.ReactElement; "aria-label"?: string; /** Spoken for the "…" button, e.g. (n) => `Show ${n} more`. */ expandLabel?: (hidden: number) => string; className?: string; }
export interface PaginationProps { page: number; pageCount: number; onPageChange: (page: number) => void; siblingCount?: number; variant?: "full" | "compact"; "aria-label"?: string; previousLabel?: string; nextLabel?: string; /** Spoken per page, e.g. (n) => `Page ${n}`. */ pageLabel?: (page: number) => string; /** The compact counter, e.g. (page, count) => `${page} of ${count}`. */ ofLabel?: (page: string, count: string) => string; className?: string; }

/* ── Forms ── */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> { /** underline: a bottom line only. */ variant?: "outline" | "soft" | "underline"; size?: Size; /** × while the field has text. */ clearable?: boolean; onClear?: () => void; clearLabel?: string; /** Corner shape; default radius-field. */ radius?: "default" | "full" | "md" | "sm" | "none"; leadingIcon?: React.ReactNode; trailingIcon?: React.ReactNode;
  /** Unit or helper text inside the field at inline-end. */ affix?: React.ReactNode; /** Keyboard hint chip, e.g. "/" or ["Mod", "K"]. */ kbd?: string | string[]; invalid?: boolean; /** Interactive control at inline-end (e.g. the PasswordInput toggle). Unlike the icons, it is not hidden from assistive tech. */ action?: React.ReactNode; /** Classes for the native input; `className` styles the box. */ inputClassName?: string; }
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { invalid?: boolean; autoGrow?: boolean; /** Soft limit: shows "n / max", and past it the counter turns red and the field becomes invalid. */ maxCount?: number; /** Classes for the native textarea; `className` styles the box. */ textareaClassName?: string; }
export interface SelectProps<T extends string = string> { options: { value: T; label: string; disabled?: boolean; icon?: React.ReactNode; description?: string; /** Listed under this heading. */ group?: string }[]; leadingIcon?: React.ReactNode; radius?: "default" | "full" | "md" | "sm" | "none"; /** Pick several, with values / defaultValues / onValuesChange. */ multiple?: boolean; values?: T[]; defaultValues?: T[]; onValuesChange?: (values: T[]) => void; value?: T | null; onValueChange?: (value: T) => void; placeholder?: string; variant?: "outline" | "soft" | "underline"; size?: Size; invalid?: boolean; disabled?: boolean; defaultValue?: T; required?: boolean; name?: string; /** Needed when there is no FormField label. */ "aria-label"?: string; className?: string; }
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { label?: React.ReactNode; description?: React.ReactNode; indeterminate?: boolean; invalid?: boolean; /** Box 16 · 20 · 24 px. */ size?: "sm" | "md" | "lg"; /** Fill when checked. */ tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; /** Strike the label while checked. */ lineThrough?: boolean; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; disabled?: boolean; required?: boolean; name?: string; value?: string; /** Required when there is no visible label (e.g. a table row checkbox). */ "aria-label"?: string; className?: string; }
export interface RadioGroupProps { name?: string; value?: string; onValueChange?: (value: string) => void; orientation?: "vertical" | "horizontal"; legend: string; children: React.ReactNode; /** Disc 16 · 20 · 24 px for the whole group. */ size?: "sm" | "md" | "lg"; tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; defaultValue?: string; disabled?: boolean; required?: boolean; className?: string; }
export interface RadioProps { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean; }
export interface SwitchProps { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; /** States the setting, never "On / Off". */ label?: React.ReactNode; description?: React.ReactNode; /** row: switch at inline-end, for settings lists. */ layout?: "inline" | "row"; /** Track 32×20 · 40×24 · 48×28 px. */ size?: "sm" | "md" | "lg"; tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; /** Icon in the thumb; a function gets the checked state. */ thumbIcon?: React.ReactNode | ((checked: boolean) => React.ReactNode); disabled?: boolean; name?: string; "aria-label"?: string; className?: string; }
export interface FormFieldProps { label: string; required?: boolean; hint?: React.ReactNode; /** Replaces the hint and marks the control invalid. */ error?: React.ReactNode; layout?: "stack" | "row"; /** The control; receives id and aria-describedby. */ children: React.ReactElement; disabled?: boolean; }

/* ── Data display ── */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { variant?: "outline" | "flat" | "sunken" | "elevated"; padding?: "compact" | "default"; interactive?: boolean; title?: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; footer?: React.ReactNode; }
export interface StatCardProps { label: React.ReactNode; /** A number counts up on first view and uses locale digits; a string is shown as it is. */ value: number | string; delta?: { value: string; direction: "up" | "down" | "flat"; "aria-label": string }; meta?: React.ReactNode; size?: "default" | "hero"; loading?: boolean; /** Number formatting for a numeric value. */ format?: Intl.NumberFormatOptions; className?: string; }
export interface BadgeProps { /** up and down are for deltas. */ tone?: Tone | "accent" | "inverse" | "up" | "down"; variant?: "solid" | "soft"; size?: "sm" | "md"; dot?: boolean; icon?: React.ReactNode; children: React.ReactNode; }
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { /** A toggle chip (filters); pressed takes the selection colour. */ selected?: boolean; /** sm 22 · md 32 · lg 40 px. Default md. */ size?: "sm" | "md" | "lg"; /** Default neutral. */ tone?: "neutral" | "brand" | "success" | "warning" | "danger" | "info"; /** outline (default) · solid · soft (tint) · dot (outline with a dot in the tone). */ variant?: "outline" | "solid" | "soft" | "dot"; /** Corner shape. Default full. */ radius?: "full" | "md" | "sm" | "none"; /** Leading icon. */ icon?: React.ReactNode; /** An Avatar at inline-start, sized to the chip. */ avatar?: React.ReactNode; /** Trailing icon; hidden when onRemove is set. */ endIcon?: React.ReactNode; onRemove?: () => void; /** Name of the remove button. Default "Remove {label}". */ removeLabel?: string; disabled?: boolean; children: string; }
export interface AvatarProps { name: string; src?: string; size?: "xs" | "sm" | "md" | "lg" | "xl"; tone?: "brand" | "neutral" | "inverse" | "success" | "warning" | "danger" | "info"; /** Corner shape; default radius-avatar. */ radius?: "default" | "full" | "lg" | "md" | "sm"; /** Ring in the tone. */ bordered?: boolean; /** Replaces the initials when there is no photo. */ fallback?: React.ReactNode; status?: "online" | "away" | "offline"; }
export interface AvatarGroupProps { max?: number; size?: AvatarProps["size"]; children: React.ReactNode; /** Spoken for the "+N" avatar, e.g. (n) => `${n} more people`. */ overflowLabel?: (hidden: number) => string; }
export interface TableToolbarProps { /** Big number with a label. */ count?: { value: React.ReactNode; label: React.ReactNode }; search?: React.ReactNode; /** Filters, export, page size at inline-end. */ actions?: React.ReactNode; className?: string; }
export interface TableProps { /** compact 44 · default 56 · relaxed 64. */ density?: "compact" | "default" | "relaxed"; /** Scroll inside with the header pinned. */ maxHeight?: string; /** Rows become cards below 640px. */ stackOnMobile?: boolean; "aria-label"?: string; caption?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface TableRowProps { selected?: boolean; children: React.ReactNode; className?: string; }
export interface TableHeaderCellProps { align?: "start" | "end"; sort?: "asc" | "desc" | "none"; onSort?: () => void; width?: string; children?: React.ReactNode; className?: string; }
export interface TableCellProps { align?: "start" | "end"; muted?: boolean; /** Label in the mobile card view. */ label?: string; /** Card title on mobile. */ primary?: boolean; colSpan?: number; children?: React.ReactNode; className?: string; }
export interface DataTableColumn<T> { id: string; header: React.ReactNode; cell: (row: T) => React.ReactNode; /** Makes the column sortable. */ sortValue?: (row: T) => string | number | Date | null | undefined; align?: "start" | "end"; muted?: boolean; width?: string; mobileLabel?: string; primary?: boolean; }
export interface DataTableProps<T> { columns: DataTableColumn<T>[]; rows: T[]; getRowId: (row: T) => string; "aria-label": string; sort?: { column: string; direction: "asc" | "desc" } | null; defaultSort?: { column: string; direction: "asc" | "desc" } | null; onSortChange?: (sort: { column: string; direction: "asc" | "desc" } | null) => void; /** Rows come sorted from the server. */ manualSort?: boolean; selectable?: boolean; selected?: string[]; onSelectedChange?: (ids: string[]) => void; rowLabel?: (row: T) => string; selectAllLabel?: string; loading?: boolean; loadingRows?: number; empty?: React.ReactNode; density?: "compact" | "default" | "relaxed"; maxHeight?: string; stackOnMobile?: boolean; /** Rows per page; adds Pagination below. */ pageSize?: number; page?: number; onPageChange?: (page: number) => void; /** Server-side paging: total count; rows = current page. */ totalRows?: number; rangeLabel?: (from: string, to: string, total: string) => string; className?: string; /** Labels of the Pagination under the table. */ paginationLabels?: Pick< PaginationProps, "aria-label" | "previousLabel" | "nextLabel" | "pageLabel" | "ofLabel" >; }
export interface ProgressProps { /** 0–100; null while the amount is unknown. */ value: number | null; tone?: "brand" | "ink" | "success" | "danger"; size?: "md" | "lg"; label?: string; showValue?: boolean; /** Accessible name when there is no visible label. */ "aria-label"?: string; className?: string; }
export interface ChartCardProps { stats?: StatCardProps[]; headline?: { value: string; caption: string }; series: { id: string; label: string; icon?: React.ReactNode; data: { x: string | number | Date; y: number }[] }[];
  /** The one series drawn in chart-1; others are muted. */ focusedSeriesId: string; /** Pass to control focus; without it the legend switches focus itself. */ onFocusedSeriesChange?: (id: string) => void; variant?: "line-bars" | "line" | "bars"; range?: string; ranges?: string[]; onRangeChange?: (range: string) => void; rangesLabel?: string;
  markers?: { x: string | number | Date; icon: React.ReactNode; tone?: "ink" | "brand"; label?: string }[]; /** Range scrubber under the plot. Default true. */ scrubber?: boolean; /** [first, last] point indexes, or null for the whole period. */ onSelectionChange?: (selection: [number, number] | null) => void; scrubberLabel?: string; legendLabel?: string; loading?: boolean; emptyTitle?: string; emptyDescription?: React.ReactNode; formatValue?: (v: number) => string; formatX?: (x: string | number | Date) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; /** Names of the two scrubber thumbs. Default: scrubberLabel with "(start)" and "(end)". */ scrubberThumbLabels?: [string, string]; className?: string; }
export interface EmptyStateProps { icon?: React.ReactNode; title: string; description?: React.ReactNode; actions?: React.ReactNode; /** Heading level of the title in the page outline. */ headingLevel?: 2 | 3 | 4; className?: string; }
export interface SkeletonProps { shape?: "line" | "title" | "circle" | "block"; width?: string | number; height?: string | number; }

/* ── Feedback ── */
export interface AlertProps { tone?: Tone; title: string; children?: React.ReactNode; actions?: React.ReactNode; onDismiss?: () => void; /** soft (tint, default) · outline · solid. */ variant?: "soft" | "outline" | "solid"; /** Replaces the tone icon; false hides it. */ icon?: React.ReactNode | false; dismissLabel?: string; className?: string; }
export interface ToastProps { title: string; description?: string; status?: "success" | "danger"; action?: { label: string; onClick: () => void }; /** ms; default 5000 */ duration?: number; }
/** Toasts are created imperatively; <ToastRegion /> (Base UI Toast.Provider + Toast.Viewport) renders them once near the root. */
export interface ToastApi {
  /** Shows a toast and returns its id. Max 3 visible; older ones leave first. */
  show(toast: ToastProps): string;
  /** Updates a visible toast, e.g. "Exporting…" → "Export ready". */
  update(id: string, toast: Partial<ToastProps>): void;
  close(id: string): void;
  /** Shows a loading toast that turns into success or danger when the promise settles. */
  promise<T>(promise: Promise<T>, messages: { loading: string; success: string | ((value: T) => string); error: string | ((error: unknown) => string) }): Promise<T>;
}
export declare function useToast(): ToastApi;
export interface ToastRegionProps { /** Logical, so start and end swap sides in RTL. Default "bottom-end". */ position?: "top-start" | "top" | "top-end" | "bottom-start" | "bottom" | "bottom-end"; limit?: number; /** Name of each toast's close button. Default "Dismiss". */ dismissLabel?: string; /** Name of the region for screen readers. Default "Messages". */ "aria-label"?: string; /** The app; the region renders its toasts in a portal. */ children: React.ReactNode; }
export interface TooltipProps { content: React.ReactNode; shortcut?: string; side?: "top" | "bottom" | "start" | "end"; align?: "start" | "center" | "end"; /** Gap in px. Default 8. */ offset?: number; /** ms from pointer arrival; default 400. */ delay?: number; closeDelay?: number; arrow?: boolean; tone?: "default" | "brand" | "success" | "warning" | "danger" | "info"; disabled?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; children: React.ReactElement; }

/* ── Overlay ── */
export interface ModalProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: React.ReactNode; size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full"; footer?: React.ReactNode; children?: React.ReactNode; /** center · top · bottom. */ placement?: "center" | "top" | "bottom"; /** opaque · blur · transparent. */ backdrop?: "opaque" | "blur" | "transparent"; /** false: outside clicks do not close it. */ dismissable?: boolean; hideClose?: boolean; /** inside (default): the dialog fits the viewport and its body scrolls between a fixed header and footer. outside: the dialog grows with its content and the page behind it scrolls instead. */ scrollBehavior?: "inside" | "outside"; /** The close button's name. Default "Close". */ closeLabel?: string; }
export interface DrawerProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; /** end (default) · start · top · bottom. Logical, so it mirrors in RTL. */ side?: "start" | "end" | "top" | "bottom"; /** Width of a start/end drawer. */ size?: "sm" | "md" | "lg" | "full"; backdrop?: "opaque" | "blur" | "transparent"; /** false: outside clicks do not close it. */ dismissable?: boolean; footer?: React.ReactNode; children?: React.ReactNode; /** The close button's name. Default "Close". */ closeLabel?: string; }
export interface DropdownMenuProps { trigger: React.ReactElement; align?: "start" | "end"; items: ({ type?: "item"; label: string; icon?: React.ReactNode; shortcut?: string; /** Muted second line. */ description?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void } | { type: "separator" } | { type: "label"; label: string })[]; }

/* ── Providers ── */
export interface DiakoProviderProps { /** Sets data-theme on <html>; "system" follows prefers-color-scheme and updates live. */ theme?: "light" | "dark" | "system"; /** Sets dir on <html> and Base UI's DirectionProvider. Defaults from locale (fa → rtl). */ dir?: Dir; /** Sets lang on <html>; switches the font stack, digits, calendar and the components' built-in texts. */ locale?: "en" | "fa"; /** Sets data-panel on <html>, selecting a panel theme (themes/<panel>.css). */ panel?: string; children: React.ReactNode; }

/* ═════════ v2 ═════════ */
type Item<T extends string = string> = { value: T; label: string; icon?: React.ReactNode; disabled?: boolean };

/* ── Layout / navigation / actions ── */
export interface TopNavProps { brand?: React.ReactNode; items: { href: string; label: string; active?: boolean }[]; end?: React.ReactNode; align?: "center" | "start"; /** Your router's link for an item, e.g. (item) => <NavLink to={item.href} />. */ renderLink?: (item: TopNavItem) => React.ReactElement; /** Names the link list. Default "Main". */ "aria-label"?: string; /** Names the menu button and drawer shown below bp-lg. Default "Menu". */ menuLabel?: string; className?: string; }
export interface SideTabsProps { items: (Item & { href?: string; /** Router link element. */ render?: React.ReactElement })[]; value: string; /** In-page sections without URLs: items become buttons. */ onValueChange?: (value: string) => void; "aria-label": string; /** Default true, from 768px. */ sticky?: boolean; className?: string; }
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> { /** auto = equal cards that wrap (min 240px). */ columns?: 12 | "auto"; }
export interface GridItemProps extends React.HTMLAttributes<HTMLDivElement> { span?: 3 | 4 | 6 | 8 | 9 | 12; /** Columns below bp-md; 6 = two side by side (KPI rows 2 × 2). Default 12. */ mobileSpan?: 6 | 12; }
export interface DividerProps { orientation?: "horizontal" | "vertical"; label?: React.ReactNode; }
export interface SectionHeaderProps { title: string; description?: React.ReactNode; actions?: React.ReactNode; /** A count beside the title, e.g. the rows in the table below. */ count?: number; className?: string; }
export interface FilterBarProps { filters: { id: string; field: string; value: string }[]; onRemove: (id: string) => void; /** Fields offered by the dashed chip menu. */ fields?: { id: string; label: string }[]; /** fieldId from fields, or none: open your own picker. */ onAdd?: (fieldId?: string) => void; /** Shown at two or more filters. */ onClear?: () => void; /** Sort and view controls. */ end?: React.ReactNode; label?: string; addLabel?: string; clearLabel?: string; className?: string; /** Name of each chip's remove button. Default "Remove filter Status: Active". */ removeLabel?: (filter: AppliedFilter) => string; }
export interface AuthCardProps { brand?: React.ReactNode; title: string; description?: React.ReactNode; footer?: React.ReactNode; /** The form and alternate-provider buttons. */ children: React.ReactNode; className?: string; }
export interface StepperProps { steps: { id: string; title: string; description?: React.ReactNode; /** Default: from current. */ status?: "upcoming" | "current" | "done" | "error" }[]; /** Current step id; sets statuses not given. */ current?: string; orientation?: "horizontal" | "vertical"; /** Done steps become buttons back. */ onStepClick?: (id: string) => void; "aria-label"?: string; className?: string; /** Read out after a step's title. Defaults "completed" / "has an error". */ statusLabels?: { done?: string; error?: string }; }
export interface CommandPaletteProps { open: boolean; onOpenChange: (open: boolean) => void; groups: { label: string; items: { id: string; label: string; icon?: React.ReactNode; /** Extra search words. */ keywords?: string[]; shortcut?: string[]; hint?: string; onSelect: () => void }[] }[]; /** "Recent" group while the search is empty. */ recent?: { id: string; label: string; icon?: React.ReactNode; keywords?: string[]; shortcut?: string[]; hint?: string; onSelect: () => void }[]; recentLabel?: string; /** ⌘K / Ctrl+K toggles it. Default true. */ hotkey?: boolean; placeholder?: string; label?: string; emptyText?: (query: string) => React.ReactNode; /** null hides the footer. */ hints?: { navigate: string; select: string; close: string } | null; }
export interface CommandPaletteTriggerProps { onClick: () => void; /** Default "Search…". */ label?: string; /** ⌘K chip. Default true. */ showShortcut?: boolean; className?: string; }
export interface TreeNode { id: string; label: string; icon?: React.ReactNode; meta?: React.ReactNode; disabled?: boolean; children?: TreeNode[] }
export interface TreeViewProps { nodes: TreeNode[]; "aria-label": string; selectedId?: string; onSelect?: (id: string) => void; expandedIds?: string[]; defaultExpandedIds?: string[]; onExpandedChange?: (ids: string[]) => void; /** Checkboxes; a branch checks everything under it. */ checkable?: boolean; checkedIds?: string[]; onCheckedChange?: (ids: string[]) => void; className?: string; }
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { variant?: "standalone" | "inline" | "quiet"; external?: boolean; trailingIcon?: React.ReactNode; /** Render through a router link. */ render?: RenderProp; /** Spoken after the text of an external link. */ externalLabel?: string; }
export interface BottomNavProps { items: { href: string; label: string; icon: React.ReactNode; active?: boolean; dot?: boolean }[]; /** Your router's link for an item, e.g. (item) => <NavLink to={item.href} />. */ renderLink?: (item: BottomNavItem) => React.ReactElement; /** Names the navigation landmark. Default "Main". */ "aria-label"?: string; className?: string; }
export interface ButtonGroupProps { variant?: "joined" | "split"; "aria-label": string; children: React.ReactNode; }
export interface CopyButtonProps { value: string; /** Show the value in a field beside the button. */ showValue?: boolean; /** Wrap a long shown value instead of truncating. */ wrap?: boolean; label?: string; copiedLabel?: string; /** Bare button only. */ variant?: ButtonProps["variant"]; size?: "sm" | "md" | "lg"; onCopy?: (value: string) => void; className?: string; }

/* ── Forms ── */
export interface NumberInputProps { /** Controlled value; null while the field is empty. */ value?: number | null; defaultValue?: number; onValueChange?: (value: number | null) => void; min?: number; max?: number; step?: number; /** Shown inside the field at inline-end ("GB", "days"). */ unit?: React.ReactNode; /** Number formatting (e.g. { style: "percent" }); digits follow the locale. */ format?: Intl.NumberFormatOptions; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; readOnly?: boolean; required?: boolean; name?: string; id?: string; /** Needed when there is no FormField label. */ "aria-label"?: string; decrementLabel?: string; incrementLabel?: string; className?: string; }
export interface PasswordInputProps extends Omit<InputProps, "type"> { /** 0 hides the meter; 1 weak … 4 strong. */ strength?: 0 | 1 | 2 | 3 | 4; strengthLabel?: string; showLabel?: string; hideLabel?: string; }
export interface OTPInputProps { length?: 4 | 6; value: string; onValueChange: (value: string) => void; onComplete?: (value: string) => void; invalid?: boolean; separator?: boolean; /** "numeric" (default) or "alphanumeric". */ validation?: "numeric" | "alphanumeric"; disabled?: boolean; name?: string; /** Group name. Default "Verification code". */ "aria-label"?: string; /** Name of each cell. Default "Digit n". */ cellLabel?: (position: number) => string; className?: string; }
export interface SliderProps { value: number | [number, number]; onValueChange: (value: number | [number, number]) => void; min?: number; max?: number; step?: number; tone?: "brand" | "ink" | "success" | "warning" | "danger" | "info"; /** Track and thumb size. */ size?: "sm" | "md" | "lg"; /** Labelled ticks under the track. */ marks?: { value: number; label: string }[]; startContent?: React.ReactNode; endContent?: React.ReactNode; formatValue?: (v: number) => string; disabled?: boolean; "aria-label": string; /** Fires once on release or after a key step: save here. */ onValueCommitted?: (value: number | [number, number]) => void; /** Visible label; the value shows at inline-end of the same row. */ label?: React.ReactNode; /** Shows min and max under the track. */ showScale?: boolean; /** Names of the two range thumbs. */ thumbLabels?: [string, string]; name?: string; className?: string; }
export interface DatePickerProps { /** ISO date; "" or undefined while empty. */ value?: string; /** ISO date, or "" when cleared. */ onValueChange: (value: string) => void; /** "persian" renders Jalali, Saturday-first. Defaults from locale. */ calendar?: "gregory" | "persian"; min?: string; max?: string; disabledDates?: (iso: string) => boolean; /** Today / Cancel / Apply; a day click then only marks the draft. */ showFooter?: boolean; /** Default: the typed format, "yyyy/mm/dd". */ placeholder?: string; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; required?: boolean; name?: string; id?: string; "aria-label"?: string; openLabel?: string; todayLabel?: string; applyLabel?: string; cancelLabel?: string; className?: string; /** Names of the calendar's previous and next buttons, e.g. { previousLabel: "ماه قبل" }. */ calendarLabels?: Pick<CalendarProps, "previousLabel" | "nextLabel" | "previousYearLabel" | "nextYearLabel">; }
export interface DateRangePickerProps extends Omit<DatePickerProps, "value" | "onValueChange" | "openLabel" | "todayLabel"> { value?: { from: string; to: string }; /** Only complete ranges; an earlier end is swapped. */ onValueChange: (value: { from: string; to: string }) => void; presets?: { id: string; label: string; range: () => { from: string; to: string } }[]; /** 2 (default): two months where they fit side by side, from 672px, or 896px with presets; else one. */ months?: 1 | 2; startLabel?: string; endLabel?: string; presetsLabel?: string; /** Submits both ISO dates with the form under this one name, start first (`formData.getAll(name)`). */ name?: string; }
export interface ComboboxProps<T extends string = string> { options: (Item<T> & { description?: string })[]; /** null while nothing is chosen. */ value?: T | null; onValueChange: (value: T | null) => void; /** Async: called as the user types; options are shown as given. */ onSearch?: (query: string) => void; loading?: boolean; emptyText?: string; /** Offers "Create ‘x’" when nothing matches exactly. */ creatable?: boolean; onCreate?: (query: string) => void; createLabel?: (query: string) => string; placeholder?: string; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; required?: boolean; name?: string; "aria-label"?: string; clearLabel?: string; className?: string; /** Read out while loading. Default "Loading…". */ loadingLabel?: string; }
export interface TagInputProps { value: string[]; onValueChange: (value: string[]) => void; /** Restricts tags to these options (opens a Combobox list). */ options?: Item[]; placeholder?: string; /** A failing tag stays, shown as invalid (danger). */ validate?: (tag: string) => boolean; max?: number; invalid?: boolean; disabled?: boolean; name?: string; "aria-label"?: string; /** Announced count. Default "n selected". */ countLabel?: (count: number) => string; removeLabel?: (tag: string) => string; emptyText?: string; className?: string; }
export interface FileUploadProps { accept?: string; maxSizeMb?: number; multiple?: boolean; /** Accepted files (type and size checked). */ onFiles: (files: File[]) => void; /** Files that failed accept or maxSizeMb, with the reason. */ onReject?: (rejections: { file: File; reason: "type" | "size" }[]) => void; /** Main line. Default "Drop files here or browse". */ label?: React.ReactNode; /** Accepted types and size limit; always state them. */ hint?: string; variant?: "dropzone" | "button"; disabled?: boolean; name?: string; className?: string; }
export interface FileItemProps { name: string; meta?: string; /** Bytes, shown locale-formatted when meta is not given. */ size?: number; state?: "uploading" | "done" | "error"; /** 0–100; null for unknown. */ progress?: number | null; error?: string; onRemove?: () => void; onRetry?: () => void; /** The File: a thumbnail by kind (image, video frame, tinted icon) and a Preview button that opens FilePreview. */ file?: File; /** Remote image or video URL for the thumbnail. */ src?: string; /** Replaces the automatic thumbnail. */ icon?: React.ReactNode; previewLabel?: string; removeLabel?: string; retryLabel?: string; className?: string; /** Name of the progress bar. Default "Uploading <name>". */ uploadingLabel?: string; /** Labels for the FilePreview that the Preview button opens. */ previewProps?: Omit<FilePreviewProps, "file">; }
export interface FilePreviewProps { file: File; zipCountLabel?: (files: number, folders: number) => string; unsupportedLabel?: string; className?: string; /** Replaces the other notes, e.g. for another language. */ labels?: Partial<FilePreviewLabels>; }
export interface FileThumbProps { name: string; type?: string; src?: string; size?: "md" | "lg"; className?: string; }
export interface RatingProps { value: number; onValueChange?: (value: number) => void; readOnly?: boolean; tone?: "amber" | "ink" | "brand" | "danger" | "success"; /** Default 5. */ max?: number; size?: "sm" | "md" | "lg"; /** A filled shape instead of the star. */ icon?: React.ReactNode; label?: React.ReactNode; /** Group (input) or image (read-only) name. */ "aria-label"?: string; /** Name of each star. Default "n stars". */ starLabel?: (count: number) => string; disabled?: boolean; className?: string; }
export interface ChoiceCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "title" | "type"> { type?: "radio" | "checkbox"; title: string; description?: React.ReactNode; end?: React.ReactNode; }
export interface ChoiceCardGroupProps { /** The fieldset legend. */ legend: React.ReactNode; hideLegend?: boolean; layout?: "stack" | "grid"; columns?: 2 | 3; children: React.ReactNode; className?: string; }
export interface InputGroupProps { /** Up to three parts in order: InputGroupAddon, Input / NumberInput / Select / Combobox, Button. */ children: React.ReactNode; className?: string; }
export interface InputGroupAddonProps { /** Fixed text or an icon; joins the field's aria-describedby. */ children: React.ReactNode; className?: string; }
export interface FormSectionProps { title: string; description?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface InlineEditProps { value: string; /** Trimmed new value; return a promise for the saving state, reject to show its message. */ onSave: (value: string) => void | Promise<void>; /** Name of the value ("Name"). */ "aria-label": string; validate?: (value: string) => string | undefined; type?: "text" | "number"; /** Read state when value is empty. */ placeholder?: React.ReactNode; editLabel?: string; saveLabel?: string; cancelLabel?: string; disabled?: boolean; className?: string; }
export interface SwatchPickerProps { /** Colour token names, e.g. "chart-1". */ options: { token: string; label: string; light?: boolean }[]; value: string; onValueChange: (token: string) => void; "aria-label": string; name?: string; disabled?: boolean; className?: string; }

/* ── Data display ── */
export interface ListProps { variant?: "plain" | "card"; interactive?: boolean; "aria-label"?: string; children: React.ReactNode; className?: string; }
export interface ListItemProps { leading?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; end?: React.ReactNode; /** Whole row is one link (chevron at the end). */ href?: string; /** Whole row is one button. */ onClick?: () => void; selected?: boolean; className?: string; }
export interface DescriptionListProps { items: { label: string; value: React.ReactNode; /** Machine value kept LTR. */ ltr?: boolean }[]; layout?: "columns" | "stack"; className?: string; }
export interface TimelineProps { variant?: "icons" | "compact"; /** Shorthand for TimelineItem children. */ items?: { id: string; icon?: React.ReactNode; tone?: "neutral" | "brand" | "success" | "danger" | "ink"; content: React.ReactNode; time: string; dateTime?: string; quote?: React.ReactNode }[]; "aria-label"?: string; children?: React.ReactNode; className?: string; }
export interface TimelineGroupProps { /** Day label. */ label: React.ReactNode; children: React.ReactNode; }
export interface AccordionProps { type?: "single" | "multiple"; variant?: "line" | "card"; /** Shorthand for AccordionItem children. */ items?: { id: string; title: React.ReactNode; content: React.ReactNode; disabled?: boolean }[]; defaultOpen?: string[]; value?: string[]; onValueChange?: (value: string[]) => void; /** Heading level around each trigger. Default 3. */ headingLevel?: 2 | 3 | 4 | 5 | 6; children?: React.ReactNode; className?: string; }
export interface KbdProps { /** One key, or several for a chord. */ keys: string | string[]; "aria-label"?: string; }
export interface CodeBlockProps { code: string; /** "text" turns highlighting off. */ language?: string; title?: string; copyable?: boolean; wrap?: boolean; /** Visible lines before scrolling. Default 20. */ maxLines?: number; "aria-label"?: string; copyLabel?: string; copiedLabel?: string; className?: string; }
export interface UserCellProps { name: string; meta?: React.ReactNode; /** Keep meta LTR (emails). */ metaLtr?: boolean; src?: string; size?: "sm" | "md"; status?: AvatarProps["status"]; className?: string; }
export interface CommentProps { author: { name: string; src?: string }; time: string; dateTime?: string; children: React.ReactNode; actions?: React.ReactNode; /** Reply Comments, one level only. */ replies?: React.ReactNode; className?: string; }
export interface CommentComposerProps { /** Trimmed text; a promise shows sending, a rejection shows its message. */ onSubmit: (text: string) => void | Promise<void>; placeholder?: string; label?: string; /** Shows an attach button. */ onAttach?: () => void; sendLabel?: string; attachLabel?: string; disabled?: boolean; className?: string; }
export interface KanbanBoardProps<Card extends { id: string }> { columns: { id: string; title: string; cards: Card[] }[]; renderCard: (card: Card) => React.ReactNode; /** index counted without the moved card. */ onMove: (cardId: string, toColumnId: string, index: number) => void; onAdd?: (columnId: string) => void; /** Card name for announcements and the Move menu. */ getCardLabel: (card: Card) => string; "aria-label": string; /** Columns scroll independently. */ columnMaxHeight?: string; moveLabel?: string; addLabel?: (columnTitle: string) => string; instructions?: string; className?: string; /** Replaces the announcements, e.g. for another language. */ messages?: Partial<KanbanMessages>; }
export interface KanbanCardProps { title: React.ReactNode; tag?: { label: string; tone?: BadgeProps["tone"] }; assignee?: React.ReactNode; meta?: React.ReactNode; }
export interface PricingCardProps { name: string; /** Formatted price in locale digits. */ price: React.ReactNode; period?: React.ReactNode; description?: React.ReactNode; features: React.ReactNode[]; cta: { label: string; onClick?: () => void; href?: string; disabled?: boolean; loading?: boolean }; featured?: boolean; badge?: React.ReactNode; /** Action becomes disabled currentLabel. */ current?: boolean; currentLabel?: string; headingLevel?: 2 | 3 | 4; className?: string; }
export interface StatusDotProps { tone?: Tone; pulse?: boolean; children: React.ReactNode; }
export interface ProgressRingProps { /** 0–100; omit for indeterminate. */ value?: number; size?: "sm" | "md" | "lg" | "fill"; tone?: "brand" | "ink" | "success" | "danger"; /** Centre text; default the locale percent, null for none. */ label?: React.ReactNode; "aria-label": string; className?: string; }
export interface RankListProps { items: { label: React.ReactNode; value: React.ReactNode; /** 0–100 */ share: number }[]; tone?: "brand" | "neutral"; "aria-label"?: string; className?: string; }
export interface ProfileHeaderProps { /** The page <h1>. */ name: string; src?: string; avatarTone?: AvatarProps["tone"]; status?: React.ReactNode; meta?: { icon?: React.ReactNode; label: React.ReactNode; /** Keep LTR (emails). */ ltr?: boolean }[]; actions?: React.ReactNode; /** Content under the header, usually Tabs. */ children?: React.ReactNode; className?: string; }

/* ── Charts (all take already-aggregated data and an aria-label summary) ── */
type Point = { x: string | number | Date; y: number };
export interface SparklineProps { data: number[]; tone?: "series" | "positive" | "negative" | "muted"; size?: "md" | "lg"; /** Omit when the number is beside it (decorative). */ "aria-label"?: string; className?: string; }
export interface BarChartProps { categories: string[]; /** Up to five. */ series: { id: string; label: string; data: number[] }[]; layout?: "grouped" | "stacked"; orientation?: "vertical" | "horizontal"; /** Highlighted category when nothing is hovered. */ focusedIndex?: number; formatValue?: (v: number) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; className?: string; }
export interface LineChartProps { /** Time points along x, oldest first. */ labels: string[]; /** Up to five; null leaves a gap. */ series: { id: string; label: string; data: (number | null)[]; dashed?: boolean }[]; smooth?: boolean; formatValue?: (v: number) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; className?: string; }
export interface DonutChartProps { parts: { id: string; label: string; value: number }[]; /** Already formatted. */ total: string; totalLabel: string; /** At most 5; the rest folds into otherLabel. */ maxParts?: number; otherLabel?: string; formatValue?: (v: number) => string; size?: "default" | "small"; "aria-label": string; className?: string; }
export interface GaugeProps { value: number; min?: number; max?: number; label: string; /** danger < warning means lower is worse. */ thresholds?: { warning?: number; danger?: number }; formatValue?: (v: number) => string; stateLabels?: Record<"normal" | "warning" | "danger", string>; className?: string; }
export interface HeatmapProps { rows: string[]; columns: string[]; /** values[row][column]; 0 = none. */ values: number[][]; /** Value of the darkest of the 5 steps. Default: the largest value. */ max?: number; formatValue?: (v: number) => string; lessLabel?: string; moreLabel?: string; "aria-label": string; tableLabel?: string; chartLabel?: string; className?: string; }

/* ── Feedback / overlay ── */
export interface BannerProps { tone?: "ink" | "brand" | "accent" | "warning" | "danger"; icon?: React.ReactNode; inset?: boolean; onDismiss?: () => void; children: React.ReactNode; /** Remembers the dismissal in localStorage under this key, so the banner stays gone. */ dismissKey?: string; dismissLabel?: string; /** "alert" for outages; "status" (default) for announcements. */ role?: "status" | "alert"; className?: string; }
export interface SpinnerProps { size?: "sm" | "lg"; tone?: "current" | "brand"; variant?: "ring" | "dots"; label?: string; }
export interface LoadingOverlayProps { loading: boolean; label?: string; /** ms before it appears; default 300. */ delay?: number; children: React.ReactNode; className?: string; }
export interface ErrorStateProps { /** "offline" shows a no-signal glyph; other strings show as is, middle digit in brand. */ code?: "404" | "403" | "500" | "offline" | (string & {}); /** The page heading. */ title: string; description?: React.ReactNode; actions?: React.ReactNode; headingLevel?: 1 | 2 | 3; className?: string; }
export interface OnboardingChecklistProps { title: string; /** 3–6; the first not done is current. */ steps: { id: string; title: string; description?: string; done: boolean; action?: { label: string; onClick: () => void } }[]; onDismiss?: () => void; dismissLabel?: string; /** After the card fades out at 100%: confirm with a Toast. */ onComplete?: () => void; completedLabel?: string; countLabel?: (done: number, total: number) => string; className?: string; }
export interface PopoverProps { trigger: React.ReactElement; title?: string; side?: "top" | "bottom" | "start" | "end"; align?: "start" | "center" | "end"; open?: boolean; onOpenChange?: (open: boolean) => void; children: React.ReactNode; className?: string; }
export interface HoverCardProps { trigger: React.ReactElement; openDelay?: number; closeDelay?: number; children: React.ReactNode; side?: "top" | "bottom"; className?: string; }
export interface CoachmarkProps { target: React.RefObject<HTMLElement | null>; title: string; description: React.ReactNode; step?: { index: number; count: number }; onNext?: () => void; onSkip?: () => void; nextLabel?: string; /** Default "Skip". */ skipLabel?: string; /** Announced progress. Default "Step 2 of 4". */ progressLabel?: (current: number, count: number) => string; side?: "top" | "bottom" | "start" | "end"; /** Default true; false hides it. */ open?: boolean; }
export interface BottomSheetProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; detents?: ("half" | "full")[]; children: React.ReactNode; /** The always-visible Cancel button's label. Default "Cancel". */ cancelLabel?: string; }
export interface ConfirmDialogProps { open: boolean; onOpenChange: (open: boolean) => void; tone?: "danger" | "warning" | "brand"; icon?: React.ReactNode; title: string; description?: React.ReactNode; confirmLabel: string; cancelLabel?: string; onConfirm: () => void | Promise<void>; /** Require typing this text to enable confirm. */ confirmText?: string; /** Label of the typing field. Default: Type “{confirmText}” to confirm. */ confirmTextLabel?: string; }
export interface NotificationPanelProps { items: { id: string; icon?: React.ReactNode; tone?: "neutral" | "brand" | "danger"; content: React.ReactNode; time: string; read: boolean; href?: string }[]; tabs?: { value: string; label: string; badge?: React.ReactNode }[]; onMarkAllRead?: () => void; footerHref?: string; tab?: string; onTabChange?: (tab: string) => void; onItemClick?: (id: string) => void; /** The Topbar bell. With it, the panel opens in a popover (380px); without it, the panel renders inline for a Drawer or a page on mobile. Give the bell an aria-label with the unread count. */ trigger?: React.ReactElement; /** Default "Notifications". */ title?: string; /** Default "Mark all read". */ markAllLabel?: string; /** Default "View all notifications". */ footerLabel?: string; /** Default "You're all caught up". */ emptyTitle?: string; /** Read out for each unread item. Default "Unread". */ unreadLabel?: string; }

/* ═════════ v3 — signature layer ═════════ */
type TileTone = "default" | "quiet" | "ink" | "brand" | "accent" | "ghost";
export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> { /** Staggered entrance on first view. Default true. */ reveal?: boolean; }
export interface BentoItemProps { colSpan?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12; rowSpan?: 1 | 2 | 3; children: React.ReactNode; }
export interface TileProps extends React.HTMLAttributes<HTMLDivElement> { tone?: TileTone; align?: "start" | "center"; interactive?: boolean; /** Render as a link or button when interactive. */ render?: RenderProp; }
export interface TileHeadProps { icon?: React.ReactNode; title?: React.ReactNode; end?: React.ReactNode; }
export interface SplitTileProps { /** Exactly two Tiles, stacked, sharing one outer shape. */ children: [React.ReactElement, React.ReactElement]; }
export interface FigureProps { /** A number uses locale digits; a string is shown as it is. */ value: number | string; unit?: string; unitPosition?: "before" | "after"; secondary?: string; size?: "md" | "lg" | "xl" | "hero"; /** Count up on first view. */ animate?: boolean; "aria-label"?: string; /** Number formatting for a numeric value (e.g. { maximumFractionDigits: 1 }). */ format?: Intl.NumberFormatOptions; className?: string; }
export interface StatTileProps extends Omit<TileProps, "children"> { icon?: React.ReactNode; label: string; figure: FigureProps; period?: { value: string; options: { value: string; label: string }[]; onChange: (v: string) => void; "aria-label"?: string }; footer?: React.ReactNode; }
export interface HeroBandProps { date: Date; calendar?: "gregory" | "persian"; greeting: string; cta?: React.ReactNode; actions?: React.ReactNode; prompt?: { placeholder: string; onFocus?: () => void; shortcut?: string[] }; /** Type the greeting once per session. */ typeOnce?: boolean; className?: string; }
export interface DateDiscProps { date: Date; calendar?: "gregory" | "persian"; size?: "sm" | "md"; className?: string; }
export interface RingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: React.ReactNode; variant?: "ring" | "solid" | "ink"; size?: Size; /** Hover micro-interaction, chosen by the icon's meaning. */ interaction?: "turn" | "tilt" | "ring" | "none"; dot?: boolean; "aria-label": string; }
export interface CtaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { tone?: "ink" | "brand" | "accent"; size?: "md" | "lg"; magnetic?: boolean; render?: RenderProp; }
export interface FloatingRailProps { orientation?: "vertical" | "horizontal"; items: ({ id: string; icon: React.ReactNode; label: string } | "separator" | "spacer")[]; value?: string; onValueChange?: (id: string) => void; "aria-label": string; /** Hover delay before the button tooltips open, in ms (default 400). */ tooltipDelay?: number; className?: string; }
export interface SlideToggleProps<T extends string = string> { options: { value: T; label: string }[]; value: T; onValueChange: (value: T) => void; "aria-label": string; className?: string; }
export interface DashPagerProps { count: number; index: number; onIndexChange: (index: number) => void; /** Spoken per position; default "Slide n". */ label?: (position: number) => string; "aria-label"?: string; className?: string; }
export interface OrbitGaugeProps { /** 0–100 */ value: number; display: string; label: string; size?: "sm" | "md"; className?: string; }
export interface DotMatrixProps { total: number; filled: number; current?: number; columns?: number; tone?: "brand" | "ink"; "aria-label": string; className?: string; }
export interface RingStackProps { rings: [RingDatum, RingDatum] | [RingDatum, RingDatum, RingDatum]; center?: React.ReactNode; "aria-label": string; className?: string; }
export interface RingDatum { label: string; /** 0–100 */ value: number; display: string; }
export interface WaveBarsProps { /** Shares (0–1) as given; other numbers are scaled to the largest. */ data: number[]; highlight?: number[] | { from: number; to: number }; formatValue?: (v: number, i: number) => string; "aria-label": string; className?: string; }
export interface MilestoneTrackProps { items: { id: string; label: string; date: string; /** ISO date for the time element. */ dateTime?: string; /** 0–1 along the track; if any is above 1, all are read as 0–100. */ position: number; state?: "past" | "current" | "next" }[]; /** Read out after the date of a current or next milestone. Defaults "current" / "next". */ stateLabels?: { current?: string; next?: string }; "aria-label"?: string; className?: string; }
export interface ScaleRatingProps { value?: number; onValueChange: (value: number) => void; /** Five word labels, lowest first. */ labels: [string, string, string, string, string]; minLabel?: string; maxLabel?: string; "aria-label": string; className?: string; }
export interface NotchCardProps { href: string; tone?: TileTone; buttonVariant?: "solid" | "ink"; /** Colour behind the card, for the notch halo. Default bg-canvas. */ ground?: string; children: React.ReactNode; }
export interface PromoTileProps { tone?: "brand" | "ink"; title: string; description?: string; cta: React.ReactNode; onDismiss?: () => void; dismissLabel?: string; className?: string; }

/* ── Motion hooks (lib/motion.ts) ── */
export declare function useReveal(ref: React.RefObject<HTMLElement | null>, options?: { once?: boolean }): void;
export declare function useCountUp(ref: React.RefObject<HTMLElement | null>, value: number, options?: { duration?: number; format?: (n: number) => string }): void;
export declare function useMagnetic(target: React.RefObject<HTMLElement | null> | HTMLElement | null, options?: { strength?: number; max?: number; enabled?: boolean }): void;
export declare function useSharedIndicator(containerRef: React.RefObject<HTMLElement | null>, indicatorRef: React.RefObject<HTMLElement | null>, activeKey: string | null | undefined): void; /* glides one indicator onto the item with data-indicator-key = activeKey (FloatingRail disc, Sidebar pill); writes its style directly */
export declare function useTypeOnce(ref: React.RefObject<HTMLElement | null>, text: string, options?: { key: string; cps?: number }): void;

/* ═════════ v3.2 — parts and contracts named in the READMEs ═════════ */
export interface RailButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> { icon: React.ReactNode; "aria-label": string; selected?: boolean; render?: RenderProp<{ selected: boolean }>; /** Where the label tooltip opens; a vertical rail opens toward inline-end. */ tooltipSide?: TooltipProps["side"]; /** Hover delay before the tooltip opens, in ms (default 400). */ tooltipDelay?: number; }
export interface SplitButtonProps { label: React.ReactNode; leadingIcon?: React.ReactNode; onClick: () => void; variant?: "primary" | "secondary"; size?: Size; /** Items of the attached menu (DropdownMenu items). */ menu: DropdownMenuProps["items"]; menuLabel: string; disabled?: boolean; }
export interface CalendarProps { /** ISO date (single) or range. */ value?: string | { from: string; to?: string }; onValueChange: (value: string | { from: string; to?: string }) => void; mode?: "single" | "range"; calendar?: "gregory" | "persian"; min?: string; max?: string; disabledDates?: (iso: string) => boolean; month?: string; onMonthChange?: (iso: string) => void; /** Months side by side. */ months?: 1 | 2; /** Content under the grid (Today / Apply buttons). */ footer?: React.ReactNode; /** Focuses the selected day (or today) on mount. */ autoFocus?: boolean; previousLabel?: string; nextLabel?: string; startLabel?: string; endLabel?: string; className?: string; /** The same two buttons while the month list is open. Defaults "Previous year" / "Next year". */ previousYearLabel?: string; nextYearLabel?: string; }
export interface FormActionsProps { /** Cancel / secondary actions first, the confirming action last (reading order). */ children: React.ReactNode; /** Stick to the bottom of the viewport while the form is dirty, with dirtyLabel at inline-start. */ sticky?: boolean; dirtyLabel?: string; className?: string; }
export interface TimelineItemProps { icon?: React.ReactNode; tone?: "neutral" | "brand" | "success" | "danger" | "ink"; time: string; /** ISO timestamp for <time datetime>. */ dateTime?: string; quote?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface AccordionItemProps { value: string; title: React.ReactNode; /** Muted second line. */ subtitle?: React.ReactNode; /** Icon or avatar at inline-start. */ icon?: React.ReactNode; disabled?: boolean; children: React.ReactNode; className?: string; }
export interface CodeProps extends React.HTMLAttributes<HTMLElement> { children: React.ReactNode; }
/** A KanbanBoard column (data, not a component). */
export interface KanbanColumn<Card> { id: string; title: string; cards: Card[]; }
export interface NotificationItemProps { icon?: React.ReactNode; tone?: "neutral" | "brand" | "danger"; time: string; read: boolean; href?: string; onClick?: () => void; children: React.ReactNode; /** Read out for an unread item. Default "Unread". */ unreadLabel?: string; }
export interface TourProps { steps: { id: string; target: React.RefObject<HTMLElement | null>; title: string; description: React.ReactNode }[]; open: boolean; onOpenChange: (open: boolean) => void; index?: number; onIndexChange?: (index: number) => void; nextLabel?: string; doneLabel?: string; skipLabel?: string; progressLabel?: (current: number, count: number) => string; }
```

# Part 7 — components.css

```css
/* Diako UI — component styles (reference implementation).
   Rules: every colour, radius, shadow, size and duration is a token from tokens.json.
   Logical properties only, so one stylesheet serves LTR and RTL.
   Each component exposes --_* component tokens; variants only re-point those. */

/* ───────── base ───────── */
.hl-root, .hl-root *, .hl-root *::before, .hl-root *::after { box-sizing: border-box; }
.hl-root { margin: 0; font-family: var(--hl-font, var(--font-sans)); font-size: 14px; line-height: 22px; color: var(--text-primary); background: var(--bg-surface); -webkit-font-smoothing: antialiased; font-variant-numeric: tabular-nums; }
:where([dir="rtl"], [lang="fa"]) { --hl-font: var(--font-fa); }
:where([dir="ltr"]) { --hl-font: var(--font-sans); }
/* Persian script never takes tracking; generated type classes are re-pointed here. */
:where([dir="rtl"], [lang="fa"]) :where(.display-xl, .display-lg, .display-md, .h1, .h2, .h3, .h4, .body-lg, .body, .body-sm, .caption, .overline, .label-lg, .label, .label-sm, .stat, .stat-sm) { font-family: var(--font-fa); letter-spacing: 0; }
.hl-root :where(button, input, select, textarea) { font: inherit; color: inherit; }
/* Safari on an iPhone or iPad zooms into a field whose text is under 16px. Only Safari there knows -webkit-touch-callout. */
@supports (-webkit-touch-callout: none) { .hl-root :where(input, select, textarea) { font-size: max(16px, 1em); } }
.hl-root :where(a) { color: var(--brand-text); text-underline-offset: 3px; }
.hl-icon { inline-size: var(--icon-md, 20px); block-size: var(--icon-md, 20px); flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.hl-icon--sm { inline-size: var(--icon-sm, 16px); block-size: var(--icon-sm, 16px); }
.hl-icon--lg { inline-size: var(--icon-lg, 24px); block-size: var(--icon-lg, 24px); }
[dir="rtl"] .hl-icon--flip { transform: scaleX(-1); } /* chevrons, arrows, back/forward */
.hl-sr { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.hl-root :where(a, button, input, select, textarea, [tabindex]):focus-visible, [data-force="focus"] { outline: none; box-shadow: var(--shadow-focus); }
@media (prefers-reduced-motion: reduce) { .hl-root *, .hl-root *::before, .hl-root *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }

/* ───────── Button / IconButton ───────── */
.hl-btn { --_bg: var(--button-primary-bg); --_bg-hover: var(--button-primary-bg-hover); --_bg-active: var(--button-primary-bg-hover); --_fg: var(--button-primary-text); --_bd: transparent; --_h: var(--control-md, 40px); --_px: var(--pad-control-x, 20px);
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); block-size: var(--_h); padding-inline: var(--_px); border: var(--border-hairline, 1px) solid var(--_bd); border-radius: var(--radius-control); background: var(--_bg); color: var(--_fg); font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; text-decoration: none; cursor: pointer; user-select: none;
  transition: background-color var(--duration-fast, 140ms) var(--ease-standard, ease), border-color var(--duration-fast, 140ms) var(--ease-standard, ease), transform var(--duration-micro, 100ms) var(--ease-standard, ease), box-shadow var(--duration-fast, 140ms) var(--ease-standard, ease); }
.hl-btn:hover, .hl-btn[data-force="hover"] { background: var(--_bg-hover); }
.hl-btn:active, .hl-btn[data-force="active"] { background: var(--_bg-active); transform: scale(var(--scale-press, 0.97)); }
.hl-btn:disabled, .hl-btn[aria-disabled="true"] { opacity: var(--opacity-disabled, 0.5); cursor: not-allowed; pointer-events: none; }
.hl-btn--brand { --_bg: var(--button-brand-bg); --_bg-hover: var(--button-brand-bg-hover); --_bg-active: var(--button-brand-bg-pressed); --_fg: var(--button-brand-text); }
.hl-btn--secondary { --_bg: var(--button-secondary-bg); --_bg-hover: var(--button-ghost-hover); --_bg-active: var(--button-ghost-hover); --_fg: var(--button-secondary-text); --_bd: var(--button-secondary-border); }
.hl-btn--soft { --_bg: var(--button-soft-bg); --_bg-hover: var(--button-ghost-hover); --_bg-active: var(--button-ghost-hover); --_fg: var(--button-secondary-text); }
.hl-btn--ghost { --_bg: transparent; --_bg-hover: var(--button-ghost-hover); --_bg-active: var(--button-ghost-hover); --_fg: var(--button-secondary-text); }
.hl-btn--danger { --_bg: var(--button-danger-bg); --_bg-hover: var(--button-danger-bg-hover); --_bg-active: var(--button-danger-bg-hover); --_fg: var(--button-danger-text); }
.hl-btn--link { --_bg: transparent; --_bg-hover: transparent; --_bg-active: transparent; --_fg: var(--brand-text); --_px: 0; text-decoration: underline; text-underline-offset: 3px; }
.hl-btn--sm { --_h: var(--control-sm, 32px); --_px: var(--pad-control-x-sm, 12px); font-size: 12px; line-height: 16px; gap: var(--space-1-5); }
.hl-btn--lg { --_h: var(--control-lg, 48px); --_px: var(--pad-control-x-lg, 24px); font-size: 15px; }
.hl-btn--block { display: flex; inline-size: 100%; }
.hl-btn--icon { --_px: 0; inline-size: var(--_h); flex: none; position: relative; }
.hl-btn[data-loading="true"] { pointer-events: none; }
.hl-btn[data-loading="true"] > :not(.hl-spinner) { opacity: 0.6; }
.hl-spinner { inline-size: 16px; block-size: 16px; border-radius: var(--radius-full); border: 2px solid currentColor; border-inline-end-color: transparent; animation: hl-spin 0.7s linear infinite; }
@keyframes hl-spin { to { transform: rotate(360deg); } }
.hl-btn__dot { position: absolute; inset-block-start: 6px; inset-inline-end: 6px; inline-size: 8px; block-size: 8px; border-radius: var(--radius-full); background: var(--brand); box-shadow: 0 0 0 2px var(--bg-surface); }
.hl-btn-group { display: inline-flex; gap: var(--space-2); align-items: center; }

/* ───────── SegmentedControl ───────── */
.hl-seg { display: inline-flex; align-items: center; gap: var(--space-1); padding: var(--space-1); border-radius: var(--radius-control); background: var(--bg-sunken); }
.hl-seg__item { min-inline-size: var(--control-sm, 32px); block-size: var(--control-sm, 32px); padding-inline: var(--space-3); border: 0; border-radius: var(--radius-control); background: transparent; color: var(--text-secondary); font-size: 12px; font-weight: 500; cursor: pointer; transition: background-color var(--duration-fast, 140ms), color var(--duration-fast, 140ms); }
.hl-seg__item:hover { color: var(--text-primary); }
.hl-seg__item[aria-pressed="true"], .hl-seg__item[aria-checked="true"] { background: var(--selected-bg); color: var(--selected-text); }
.hl-seg--plain { background: transparent; padding: 0; gap: var(--space-2); }

/* ───────── Tabs ───────── */
.hl-tabs { display: flex; gap: var(--space-5); border-block-end: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-tab { position: relative; padding-block: var(--space-3); padding-inline: 0; border: 0; background: none; color: var(--tab-text); font-size: 14px; font-weight: 500; cursor: pointer; white-space: nowrap; transition: color var(--duration-fast, 140ms); }
.hl-tab:hover { color: var(--tab-text-active); }
.hl-tab[aria-selected="true"] { color: var(--tab-text-active); }
.hl-tab[aria-selected="true"]::after { content: ""; position: absolute; inset-inline: 0; inset-block-end: -1px; block-size: var(--border-thick, 2px); border-radius: var(--radius-full); background: var(--tab-indicator); }
.hl-tab:disabled { color: var(--text-disabled); cursor: not-allowed; }
.hl-tab .hl-badge { margin-inline-start: var(--space-2); }
.hl-tabs--pill { gap: var(--space-1); border: 0; }
.hl-tabs--pill .hl-tab { block-size: var(--control-md, 40px); padding-block: 0; padding-inline: var(--space-4); border-radius: var(--radius-control); color: var(--text-secondary); }
.hl-tabs--pill .hl-tab:hover { background: var(--bg-hover); }
.hl-tabs--pill .hl-tab[aria-selected="true"] { background: var(--selected-bg); color: var(--selected-text); }
.hl-tabs--pill .hl-tab[aria-selected="true"]::after { display: none; }

/* ───────── Breadcrumb / Pagination ───────── */
.hl-crumbs { display: flex; align-items: center; gap: var(--space-2); margin: 0; padding: 0; list-style: none; font-size: 13px; color: var(--text-muted); }
.hl-crumbs a { color: var(--text-secondary); text-decoration: none; }
.hl-crumbs a:hover { color: var(--text-primary); text-decoration: underline; }
.hl-crumbs [aria-current="page"] { color: var(--text-primary); font-weight: 500; }
.hl-pager { display: inline-flex; align-items: center; gap: var(--space-1); }
.hl-pager__item { min-inline-size: var(--control-sm, 32px); block-size: var(--control-sm, 32px); padding-inline: var(--space-2); display: inline-flex; align-items: center; justify-content: center; border: var(--border-hairline, 1px) solid transparent; border-radius: var(--radius-control); background: none; color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer; }
.hl-pager__item:hover { background: var(--bg-hover); color: var(--text-primary); }
.hl-pager__item[aria-current="page"] { background: var(--selected-bg); color: var(--selected-text); }
.hl-pager__item:disabled { color: var(--text-disabled); cursor: not-allowed; background: none; }
.hl-pager__gap { color: var(--text-muted); padding-inline: var(--space-1); }

/* ───────── FormField / Input / Select ───────── */
.hl-field { display: grid; gap: var(--space-1-5); min-inline-size: 0; }
.hl-field__label { font-size: 14px; line-height: 20px; font-weight: 500; color: var(--field-label); }
.hl-field__req { color: var(--danger-text); margin-inline-start: var(--space-0-5); }
.hl-field__hint { font-size: 12px; line-height: 16px; color: var(--field-hint); }
.hl-field__error { display: flex; align-items: center; gap: var(--space-1); font-size: 12px; line-height: 16px; color: var(--danger-text); }
.hl-field--row { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: start; column-gap: var(--space-6); }
.hl-input { --_bg: var(--field-bg); --_bd: var(--field-border); --_h: var(--control-md, 40px);
  display: flex; align-items: center; gap: var(--space-2); block-size: var(--_h); padding-inline: var(--pad-field-x, 16px); border: var(--border-hairline, 1px) solid var(--_bd); border-radius: var(--radius-field); background: var(--_bg); color: var(--field-text); transition: border-color var(--duration-fast, 140ms), box-shadow var(--duration-fast, 140ms), background-color var(--duration-fast, 140ms); }
.hl-input > .hl-icon { color: var(--text-muted); }
.hl-input > :where(input, select, textarea) { flex: 1; min-inline-size: 0; block-size: 100%; padding: 0; border: 0; outline: 0; background: transparent; font-size: 14px; text-align: start; }
.hl-input > :where(input, textarea)::placeholder { color: var(--field-placeholder); opacity: 1; }
.hl-input:hover, .hl-input[data-force="hover"] { --_bd: var(--field-border-hover); }
.hl-input:focus-within, .hl-input[data-force="focus"] { --_bd: var(--field-border-focus); box-shadow: var(--shadow-focus); }
.hl-input > :focus-visible { box-shadow: none !important; }
.hl-input[aria-invalid="true"], .hl-input:has([aria-invalid="true"]) { --_bd: var(--field-border-invalid); }
.hl-input[data-disabled="true"], .hl-input:has(:disabled) { --_bg: var(--field-bg-disabled); --_bd: var(--border-default); color: var(--text-disabled); cursor: not-allowed; }
.hl-input[data-disabled="true"] > *, .hl-input:has(:disabled) > * { cursor: not-allowed; }
.hl-input--soft { --_bg: var(--field-bg-soft); --_bd: transparent; }
.hl-input--soft:hover { --_bg: var(--bg-hover); --_bd: transparent; }
.hl-input--sm { --_h: var(--control-sm, 32px); padding-inline: var(--space-3); }
.hl-input--lg { --_h: var(--control-lg, 48px); padding-inline: var(--space-5); }
.hl-input--area { block-size: auto; min-block-size: 96px; padding-block: var(--space-3); align-items: stretch; border-radius: var(--radius-field-area); }
.hl-input--area > textarea { resize: vertical; line-height: 22px; }
.hl-input__affix { color: var(--text-muted); font-size: 13px; white-space: nowrap; }
.hl-input__kbd { direction: ltr; unicode-bidi: isolate; padding-inline: var(--space-1-5); border-radius: var(--radius-popover); background: var(--bg-sunken); color: var(--text-muted); font-family: var(--font-mono); font-size: 11px; line-height: 18px; }
.hl-input > select { appearance: none; cursor: pointer; }
.hl-select__value { flex: 1; min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: start; }
.hl-select__value[data-placeholder] { color: var(--text-muted); }
button.hl-input { cursor: pointer; inline-size: 100%; }

/* ───────── Checkbox / Radio / Switch ───────── */
.hl-check { display: inline-flex; align-items: flex-start; gap: var(--space-3); cursor: pointer; font-size: 14px; line-height: 20px; }
.hl-check > input { position: absolute; opacity: 0; inline-size: 20px; block-size: 20px; margin: 0; cursor: inherit; }
.hl-check__box { inline-size: 20px; block-size: 20px; flex: none; display: grid; place-items: center; border: var(--border-hairline, 1px) solid var(--border-strong); border-radius: var(--radius-check); background: var(--field-bg); color: transparent; transition: background-color var(--duration-fast, 140ms), border-color var(--duration-fast, 140ms); }
.hl-check__box > svg { inline-size: 14px; block-size: 14px; fill: none; stroke: currentColor; stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
.hl-check--radio .hl-check__box { border-radius: var(--radius-full); }
.hl-check--radio .hl-check__box::after { content: ""; inline-size: 8px; block-size: 8px; border-radius: var(--radius-full); background: currentColor; }
.hl-check:hover .hl-check__box { border-color: var(--text-primary); }
.hl-check > input:checked + .hl-check__box, .hl-check > input:indeterminate + .hl-check__box { background: var(--selected-bg); border-color: var(--selected-bg); color: var(--selected-text); }
.hl-check > input:focus-visible + .hl-check__box { box-shadow: var(--shadow-focus); }
.hl-check > input:disabled + .hl-check__box { background: var(--bg-sunken); border-color: var(--border-default); }
.hl-check > input:disabled:checked + .hl-check__box { background: var(--text-disabled); border-color: var(--text-disabled); }
.hl-check:has(input:disabled) { color: var(--text-disabled); cursor: not-allowed; }
.hl-check[aria-invalid="true"] .hl-check__box { border-color: var(--danger-text); }
.hl-check__text small { display: block; font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-switch { display: inline-flex; align-items: center; gap: var(--space-3); cursor: pointer; font-size: 14px; line-height: 20px; }
.hl-switch > input { position: absolute; opacity: 0; inline-size: 40px; block-size: 24px; margin: 0; cursor: inherit; }
.hl-switch__track { inline-size: 40px; block-size: 24px; flex: none; padding: 3px; display: flex; border-radius: var(--radius-full); background: var(--switch-track-off); transition: background-color var(--duration-base, 220ms) var(--ease-standard, ease); }
.hl-switch__track::after { content: ""; inline-size: 18px; block-size: 18px; border-radius: var(--radius-full); background: var(--switch-thumb); box-shadow: var(--shadow-xs); transition: margin var(--duration-base, 220ms) var(--ease-spring, ease); }
.hl-switch > input:checked + .hl-switch__track { background: var(--selected-bg); }
.hl-switch > input:checked + .hl-switch__track::after { margin-inline-start: 16px; background: var(--selected-text); }
.hl-switch > input:focus-visible + .hl-switch__track { box-shadow: var(--shadow-focus); }
.hl-switch:has(input:disabled) { opacity: var(--opacity-disabled, 0.5); cursor: not-allowed; }

/* ───────── Badge / Chip / Avatar ───────── */
.hl-badge { --_bg: var(--badge-neutral-bg); --_fg: var(--badge-neutral-text);
  display: inline-flex; align-items: center; gap: var(--space-1); block-size: 22px; padding-inline: var(--space-2); border-radius: var(--radius-badge); background: var(--_bg); color: var(--_fg); font-size: 12px; line-height: 16px; font-weight: 500; white-space: nowrap; }
.hl-badge--brand { --_bg: var(--brand); --_fg: var(--on-brand); }
.hl-badge--accent, .hl-badge--success { --_bg: var(--accent); --_fg: var(--on-accent); }
.hl-badge--warning { --_bg: var(--warning); --_fg: var(--on-warning); }
.hl-badge--danger { --_bg: var(--danger); --_fg: var(--on-danger); }
.hl-badge--info { --_bg: var(--info); --_fg: var(--on-info); }
.hl-badge--inverse { --_bg: var(--bg-inverse); --_fg: var(--text-inverse); }
.hl-badge--soft.hl-badge--brand { --_bg: var(--brand-subtle); --_fg: var(--brand-text); }
.hl-badge--soft.hl-badge--success, .hl-badge--soft.hl-badge--accent { --_bg: var(--success-subtle); --_fg: var(--success-text); }
.hl-badge--soft.hl-badge--warning { --_bg: var(--warning-subtle); --_fg: var(--warning-text); }
.hl-badge--soft.hl-badge--danger { --_bg: var(--danger-subtle); --_fg: var(--danger-text); }
.hl-badge--soft.hl-badge--info { --_bg: var(--info-subtle); --_fg: var(--info-text); }
.hl-badge--sm { block-size: 18px; padding-inline: var(--space-1-5); font-size: 11px; }
.hl-badge--count { min-inline-size: 22px; justify-content: center; padding-inline: var(--space-1-5); }
.hl-badge__dot { inline-size: 6px; block-size: 6px; border-radius: var(--radius-full); background: currentColor; }
.hl-chip { display: inline-flex; align-items: center; gap: var(--space-1-5); block-size: var(--control-sm, 32px); padding-inline: var(--space-3); border: var(--border-hairline, 1px) solid var(--border-default); border-radius: var(--radius-control); background: var(--bg-raised); color: var(--text-primary); font-size: 13px; font-weight: 500; cursor: pointer; transition: background-color var(--duration-fast, 140ms), border-color var(--duration-fast, 140ms); }
.hl-chip:hover { background: var(--bg-hover); }
.hl-chip[aria-pressed="true"] { background: var(--selected-bg); border-color: var(--selected-bg); color: var(--selected-text); }
.hl-chip:disabled { opacity: var(--opacity-disabled, 0.5); cursor: not-allowed; }
.hl-chip__remove { display: grid; place-items: center; inline-size: 18px; block-size: 18px; margin-inline-end: -4px; padding: 0; border: 0; border-radius: var(--radius-control); background: transparent; color: inherit; cursor: pointer; }
.hl-chip__remove:hover { background: var(--bg-hover); }
.hl-avatar { --_s: 40px; position: relative; display: inline-grid; place-items: center; inline-size: var(--_s); block-size: var(--_s); flex: none; border-radius: var(--radius-avatar); background: var(--avatar-bg); color: var(--avatar-text); font-size: calc(var(--_s) * 0.36); font-weight: 600; line-height: 1; }
.hl-avatar > img { inline-size: 100%; block-size: 100%; border-radius: inherit; object-fit: cover; }
.hl-avatar--xs { --_s: 24px; } .hl-avatar--sm { --_s: 32px; } .hl-avatar--lg { --_s: 56px; }
.hl-avatar--neutral { background: var(--bg-sunken); color: var(--text-secondary); }
.hl-avatar--inverse { background: var(--selected-bg); color: var(--selected-text); }
.hl-avatar__status { position: absolute; inset-block-end: 0; inset-inline-end: 0; inline-size: 28%; block-size: 28%; min-inline-size: 8px; min-block-size: 8px; border-radius: var(--radius-full); background: var(--success); box-shadow: 0 0 0 2px var(--bg-surface); }
.hl-avatar__status[data-status="away"] { background: var(--warning); } .hl-avatar__status[data-status="offline"] { background: var(--border-strong); }
.hl-avatar-group { display: inline-flex; }
.hl-avatar-group > .hl-avatar { box-shadow: 0 0 0 2px var(--bg-surface); }
.hl-avatar-group > .hl-avatar + .hl-avatar { margin-inline-start: -8px; }

/* ───────── Card / StatCard / Progress ───────── */
.hl-card { --_pad: var(--pad-card, 24px); display: flex; flex-direction: column; gap: var(--space-4); padding: var(--_pad); border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-card); background: var(--card-bg); box-shadow: var(--shadow-card, none); color: var(--text-primary); min-inline-size: 0; }
.hl-card--flat { border-color: transparent; background: transparent; --_pad: 0; }
.hl-card--sunken { border-color: transparent; background: var(--bg-sunken); }
.hl-card--elevated { border-color: transparent; box-shadow: var(--shadow-md); }
.hl-card--interactive { cursor: pointer; transition: box-shadow var(--duration-base, 220ms) var(--ease-standard, ease), transform var(--duration-base, 220ms) var(--ease-standard, ease), border-color var(--duration-fast, 140ms); }
.hl-card--interactive:hover { border-color: var(--card-border-hover); box-shadow: var(--shadow-card-hover); transform: translateY(calc(var(--travel-xs, 2px) * -1)); }
.hl-card--compact { --_pad: var(--pad-card-compact, 16px); gap: var(--space-3); }
.hl-card__header { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-4); }
.hl-card__title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; }
.hl-card__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--text-muted); }
.hl-card__footer { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); padding-block-start: var(--space-4); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-stat { display: grid; gap: var(--space-2); min-inline-size: 0; }
.hl-stat__label { display: flex; align-items: center; gap: var(--space-2); font-size: 14px; line-height: 20px; color: var(--text-secondary); }
.hl-stat__row { display: flex; align-items: center; gap: var(--space-2); flex-wrap: wrap; }
.hl-stat__value { font-size: 28px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; }
[dir="rtl"] .hl-stat__value { letter-spacing: 0; }
.hl-stat__meta { font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-stat--hero { justify-items: center; text-align: center; }
.hl-stat--hero .hl-stat__value { font-size: 72px; line-height: 76px; letter-spacing: -0.03em; }
.hl-progress { --_v: 0; display: block; block-size: var(--progress-height, 6px); border-radius: var(--radius-full); background: var(--progress-track); overflow: hidden; }
.hl-progress::after { content: ""; display: block; block-size: 100%; inline-size: 100%; border-radius: inherit; background: var(--progress-fill); transform: scaleX(calc(var(--_v) / 100)); transform-origin: left center; transition: transform var(--duration-slow, 360ms) var(--ease-standard, ease); }
[dir="rtl"] .hl-progress::after { transform-origin: right center; }
.hl-progress--ink::after { background: var(--bg-inverse); } .hl-progress--success::after { background: var(--chart-5); } .hl-progress--danger::after { background: var(--danger); }
.hl-progress--lg { block-size: 10px; }
.hl-progress-row { display: grid; gap: var(--space-2); }
.hl-progress-row__top { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-secondary); }

/* ───────── Table ───────── */
.hl-table-wrap { overflow-x: auto; }
.hl-table { --_row: var(--row-height, 56px); inline-size: 100%; border-collapse: collapse; font-size: 14px; }
.hl-table :where(th, td) { padding-inline: var(--pad-cell-x, 12px); text-align: start; white-space: nowrap; }
.hl-table :where(th, td):first-child { padding-inline-start: var(--space-4); } .hl-table :where(th, td):last-child { padding-inline-end: var(--space-4); }
.hl-table th { block-size: 44px; font-size: 13px; font-weight: 500; color: var(--table-header-text); }
.hl-table td { block-size: var(--_row); border-block-start: var(--border-hairline, 1px) solid var(--table-border); color: var(--text-primary); }
.hl-table tbody tr { transition: background-color var(--duration-fast, 140ms); }
.hl-table tbody tr:hover { background: var(--table-row-hover); }
.hl-table tbody tr[aria-selected="true"] { background: var(--table-row-selected); }
.hl-table .is-num { text-align: end; } .hl-table .is-muted { color: var(--text-secondary); }
.hl-table__sort { display: inline-flex; align-items: center; gap: var(--space-1-5); padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.hl-table__sort:hover, .hl-table th[aria-sort]:not([aria-sort="none"]) .hl-table__sort { color: var(--text-primary); }
.hl-table__cell { display: inline-flex; align-items: center; gap: var(--space-3); }
.hl-table--compact { --_row: 44px; font-size: 13px; } .hl-table--relaxed { --_row: 64px; }
.hl-table--sticky thead th { position: sticky; inset-block-start: 0; z-index: var(--z-sticky, 100); background: var(--bg-surface); }
.hl-status { display: inline-grid; place-items: center; inline-size: 24px; block-size: 24px; flex: none; border-radius: var(--radius-badge); background: var(--success); color: var(--on-success); }
.hl-status > svg { inline-size: 14px; block-size: 14px; fill: none; stroke: currentColor; stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
.hl-status--danger { background: var(--danger); color: var(--on-danger); } .hl-status--warning { background: var(--warning); color: var(--on-warning); } .hl-status--neutral { background: var(--bg-sunken); color: var(--text-secondary); } .hl-status--brand { background: var(--brand); color: var(--on-brand); }
.hl-toolbar { display: flex; align-items: center; gap: var(--space-2); flex-wrap: wrap; }
.hl-toolbar__spacer { flex: 1; }
.hl-toolbar__count { display: inline-flex; align-items: baseline; gap: var(--space-2); block-size: var(--control-md, 40px); padding-inline: var(--space-4); border-radius: var(--radius-control); background: var(--bg-sunken); color: var(--text-muted); font-size: 13px; }
.hl-toolbar__count b { font-size: 20px; line-height: 40px; font-weight: 500; color: var(--text-primary); }

/* ───────── Chart ───────── */
.hl-chart { display: grid; gap: var(--space-4); }
.hl-chart__plot { position: relative; }
.hl-chart__plot > svg { display: block; inline-size: 100%; block-size: auto; overflow: visible; }
.hl-chart .c-bar { fill: var(--chart-bar-muted); } .hl-chart .c-bar--on { fill: var(--chart-1); opacity: 0.55; }
.hl-chart .c-band { fill: var(--brand-subtle); }
.hl-chart .c-line { fill: none; stroke: var(--chart-1); stroke-width: var(--border-thick, 2px); stroke-linecap: round; stroke-linejoin: round; }
.hl-chart .c-line--muted { stroke: var(--chart-line-muted); stroke-width: 1px; }
.hl-chart .c-grid { stroke: var(--chart-grid); stroke-width: 1px; }
.hl-chart .c-dot { fill: var(--chart-2); stroke: var(--bg-surface); stroke-width: 2px; } .hl-chart .c-dot--brand { fill: var(--chart-1); } .hl-chart .c-dot--accent { fill: var(--accent); }
.hl-chart__axis { display: flex; justify-content: space-between; font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-chart__marker { position: absolute; display: grid; place-items: center; inline-size: 44px; block-size: 32px; border-radius: var(--radius-full); background: var(--bg-inverse); color: var(--text-inverse); transform: translate(-50%, -50%); }
.hl-chart__marker--brand { background: var(--brand); color: var(--on-brand); box-shadow: var(--shadow-brand); }
.hl-chart__tip { position: absolute; display: grid; gap: var(--space-1); padding: var(--space-3) var(--space-4); border-radius: var(--radius-popover); background: var(--bg-raised); box-shadow: var(--shadow-md); font-size: 12px; color: var(--text-muted); }
.hl-chart__tip b { font-size: 20px; line-height: 24px; font-weight: 500; color: var(--text-primary); }
.hl-legend { display: flex; gap: var(--space-6); flex-wrap: wrap; font-size: 13px; color: var(--text-muted); }
.hl-legend__item { display: inline-flex; align-items: center; gap: var(--space-2); padding: 0 0 var(--space-1); border: 0; border-block-end: 1px solid transparent; background: none; color: inherit; cursor: pointer; }
.hl-legend__item[aria-pressed="true"] { color: var(--text-primary); border-block-end-color: var(--text-primary); }
.hl-scrubber { position: relative; block-size: 28px; border-radius: var(--radius-popover); background: var(--chart-grid); }
.hl-scrubber__range { position: absolute; inset-block: 0; border-inline: 6px solid var(--border-strong); border-radius: var(--radius-popover); background: var(--bg-raised); }

/* ───────── Alert / Toast / Tooltip ───────── */
.hl-alert { --_bg: var(--bg-sunken); --_fg: var(--text-primary); --_ic: var(--text-secondary);
  display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-4); border-radius: var(--radius-popover); background: var(--_bg); color: var(--_fg); font-size: 14px; line-height: 22px; }
.hl-alert > .hl-icon { color: var(--_ic); margin-block-start: 1px; }
.hl-alert__body { flex: 1; min-inline-size: 0; }
.hl-alert__title { margin: 0; font-weight: 600; }
.hl-alert__text { margin: 0; color: var(--text-secondary); }
.hl-alert__actions { display: flex; gap: var(--space-2); margin-block-start: var(--space-3); }
.hl-alert--info { --_bg: var(--info-subtle); --_ic: var(--info-text); } .hl-alert--success { --_bg: var(--success-subtle); --_ic: var(--success-text); }
.hl-alert--warning { --_bg: var(--warning-subtle); --_ic: var(--warning-text); } .hl-alert--danger { --_bg: var(--danger-subtle); --_ic: var(--danger-text); }
.hl-alert--brand { --_bg: var(--brand-subtle); --_ic: var(--brand-text); }
.hl-toast { display: flex; align-items: center; gap: var(--space-3); min-inline-size: 280px; max-inline-size: 420px; padding-block: var(--space-3); padding-inline: var(--space-5) var(--space-3); border-radius: var(--radius-full); background: var(--toast-bg); color: var(--toast-text); box-shadow: var(--shadow-popover); font-size: 14px; line-height: 20px; }
.hl-toast__body { flex: 1; min-inline-size: 0; } .hl-toast__body small { display: block; font-size: 12px; opacity: 0.72; }
.hl-toast__action { padding: 0; border: 0; background: none; color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.hl-toast .hl-status { inline-size: 22px; block-size: 22px; }
.hl-toast-region { position: fixed; inset-block-end: var(--space-6); inset-inline-end: var(--space-6); z-index: var(--z-toast, 600); display: grid; gap: var(--space-2); }
.hl-tooltip { display: inline-block; max-inline-size: 240px; padding: var(--space-1-5) var(--space-3); border-radius: var(--radius-tooltip); background: var(--tooltip-bg); color: var(--tooltip-text); font-size: 12px; line-height: 16px; font-weight: 500; z-index: var(--z-tooltip, 700); }
.hl-tooltip kbd { direction: ltr; unicode-bidi: isolate; margin-inline-start: var(--space-2); font-family: var(--font-mono); opacity: 0.72; }

/* ───────── Modal / Drawer / DropdownMenu ───────── */
.hl-overlay { position: fixed; inset: 0; z-index: var(--z-overlay, 400); display: grid; place-items: center; padding: var(--space-6); background: var(--bg-overlay); }
.hl-modal { display: flex; flex-direction: column; inline-size: min(100%, var(--modal-width, 480px)); max-block-size: 100%; border-radius: var(--radius-overlay); background: var(--overlay-surface); color: var(--text-primary); box-shadow: var(--shadow-overlay); z-index: var(--z-modal, 500); }
.hl-modal--sm { inline-size: min(100%, 400px); } .hl-modal--lg { inline-size: min(100%, 640px); }
.hl-modal__header { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-4); padding: var(--space-6) var(--space-6) 0; }
.hl-modal__title { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; }
.hl-modal__desc { margin: var(--space-1) 0 0; font-size: 14px; line-height: 22px; color: var(--text-secondary); }
.hl-modal__body { padding: var(--space-5) var(--space-6); overflow: auto; display: grid; gap: var(--space-4); }
.hl-modal__footer { display: flex; justify-content: flex-end; gap: var(--space-2); padding: 0 var(--space-6) var(--space-6); }
.hl-drawer { position: fixed; inset-block: 0; inset-inline-end: 0; z-index: var(--z-modal, 500); display: flex; flex-direction: column; inline-size: min(100%, var(--drawer-width, 420px)); background: var(--overlay-surface); color: var(--text-primary); box-shadow: var(--shadow-overlay); border-start-start-radius: var(--radius-overlay); border-end-start-radius: var(--radius-overlay); }
.hl-drawer[data-side="start"] { inset-inline: 0 auto; border-radius: 0; border-start-end-radius: var(--radius-overlay); border-end-end-radius: var(--radius-overlay); }
.hl-drawer__header { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); padding: var(--space-5) var(--space-6); border-block-end: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-drawer__body { flex: 1; overflow: auto; padding: var(--space-6); display: grid; gap: var(--space-4); align-content: start; }
.hl-drawer__footer { display: flex; justify-content: flex-end; gap: var(--space-2); padding: var(--space-4) var(--space-6); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-menu { display: grid; min-inline-size: 208px; padding: var(--pad-menu, 6px); border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-popover); background: var(--menu-bg); color: var(--text-primary); box-shadow: var(--shadow-popover); z-index: var(--z-dropdown, 300); }
.hl-menu__label { padding: var(--space-2) var(--space-3) var(--space-1); font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-muted); }
[dir="rtl"] .hl-menu__label, [dir="rtl"] .hl-sidebar__label { letter-spacing: 0; }
.hl-menu__item { display: flex; align-items: center; gap: var(--space-3); block-size: 36px; padding-inline: var(--space-3); border: 0; border-radius: var(--radius-item); background: none; color: inherit; font-size: 14px; text-align: start; text-decoration: none; cursor: pointer; }
.hl-menu__item:hover, .hl-menu__item[data-highlighted] { background: var(--menu-item-hover); }
.hl-menu__item[aria-checked="true"], .hl-menu__item[aria-selected="true"] { font-weight: 600; }
.hl-menu__item[aria-disabled="true"] { color: var(--text-disabled); pointer-events: none; }
.hl-menu__item--danger { color: var(--danger-text); } .hl-menu__item--danger:hover { background: var(--danger-subtle); }
.hl-menu__item > .hl-icon { color: var(--text-muted); } .hl-menu__item--danger > .hl-icon { color: inherit; }
.hl-menu__end { margin-inline-start: auto; padding-inline-start: var(--space-4); color: var(--text-muted); font-family: var(--font-mono); font-size: 11px; display: inline-flex; }
.hl-menu__sep { block-size: 1px; margin: var(--space-1-5) calc(var(--space-1-5) * -1); background: var(--border-subtle); }

/* ───────── EmptyState / Skeleton ───────── */
.hl-empty { display: grid; justify-items: center; gap: var(--space-3); padding: var(--space-16) var(--space-6); text-align: center; }
.hl-empty__icon { display: grid; place-items: center; inline-size: 56px; block-size: 56px; border-radius: var(--radius-full); background: var(--bg-sunken); color: var(--text-secondary); }
.hl-empty__title { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; }
.hl-empty__text { margin: 0; max-inline-size: 44ch; color: var(--text-secondary); }
.hl-empty__actions { display: flex; gap: var(--space-2); margin-block-start: var(--space-2); }
.hl-skel { display: block; block-size: 12px; border-radius: var(--radius-full); background: linear-gradient(90deg, var(--skeleton-base) 25%, var(--skeleton-shine) 50%, var(--skeleton-base) 75%); background-size: 200% 100%; animation: hl-shimmer 1.4s linear infinite; }
.hl-skel--circle { inline-size: 40px; block-size: 40px; } .hl-skel--block { block-size: 96px; border-radius: var(--radius-card); } .hl-skel--title { block-size: 20px; inline-size: 40%; }
@keyframes hl-shimmer { to { background-position: -200% 0; } }

/* ───────── AppShell / Sidebar / Topbar / PageHeader ───────── */
.hl-shell { display: flex; min-block-size: 100%; background: var(--bg-surface); color: var(--text-primary); }
.hl-shell[data-sidebar="end"] { flex-direction: row-reverse; } /* sidebar on the inline-end side, whatever the direction */
.hl-shell__main { flex: 1; min-inline-size: 0; display: flex; flex-direction: column; }
.hl-shell__content { flex: 1; inline-size: 100%; max-inline-size: var(--content-max, 1440px); margin-inline: auto; padding: var(--pad-page-y, 32px) var(--pad-page-x, 40px); display: grid; gap: var(--gap-section, 32px); align-content: start; }
.hl-shell--inset { padding: var(--space-3); gap: var(--space-3); background: var(--bg-canvas); }
.hl-shell--inset > .hl-sidebar { border: 0; background: transparent; }
.hl-shell--inset > .hl-shell__main { border-radius: var(--radius-overlay); background: var(--bg-surface); overflow: hidden; }
.hl-sidebar { --_w: var(--sidebar-width, 264px); display: flex; flex-direction: column; gap: var(--space-4); inline-size: var(--_w); flex: none; padding: var(--space-5) var(--space-4); background: var(--sidebar-bg); color: var(--sidebar-text); border-inline-end: var(--border-hairline, 1px) solid var(--sidebar-border); z-index: var(--z-sidebar, 200); transition: inline-size var(--duration-slow, 360ms) var(--ease-standard, ease); } /* documented layout-animation exception 3 (MOTION.md rule 1) */
.hl-shell[data-sidebar="end"] > .hl-sidebar { border-inline-end: 0; border-inline-start: var(--border-hairline, 1px) solid var(--sidebar-border); }
.hl-sidebar__brand { display: flex; align-items: center; gap: var(--space-3); block-size: var(--control-md, 40px); padding-inline: var(--space-3); color: var(--text-primary); font-size: 18px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; }
.hl-sidebar__mark { inline-size: 24px; block-size: 24px; flex: none; border-radius: var(--radius-full); border: 6px solid var(--text-primary); }
.hl-sidebar__section { display: grid; gap: var(--space-1); }
.hl-sidebar__label { padding: var(--space-2) var(--space-3); font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-muted); white-space: nowrap; }
.hl-nav-item { display: flex; align-items: center; gap: var(--space-3); block-size: var(--control-md, 40px); padding-inline: var(--space-3); border: 0; border-radius: var(--radius-control); background: none; color: inherit; font-size: 14px; font-weight: 500; text-align: start; text-decoration: none; white-space: nowrap; cursor: pointer; transition: background-color var(--duration-fast, 140ms), color var(--duration-fast, 140ms); }
.hl-nav-item:hover, .hl-nav-item[data-force="hover"] { background: var(--sidebar-item-hover); color: var(--text-primary); }
.hl-nav-item[aria-current="page"] { background: var(--sidebar-item-active); color: var(--sidebar-item-active-text); }
.hl-nav-item[aria-disabled="true"] { color: var(--text-disabled); pointer-events: none; }
.hl-nav-item__label { flex: 1; min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; }
.hl-nav-item__chev { transition: transform var(--duration-base, 220ms) var(--ease-standard, ease); }
.hl-nav-item[aria-expanded="true"] .hl-nav-item__chev { transform: rotate(180deg); }
.hl-nav-sub { display: grid; gap: var(--space-1); margin-inline-start: 22px; padding-inline-start: var(--space-3); border-inline-start: var(--border-hairline, 1px) solid var(--border-default); }
.hl-nav-sub .hl-nav-item { block-size: 36px; font-weight: 400; }
.hl-nav-sub .hl-nav-item[aria-current="page"] { background: var(--sidebar-item-hover); color: var(--text-primary); font-weight: 600; }
.hl-sidebar__spacer { flex: 1; }
.hl-sidebar__footer { text-decoration: none; display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2); border-radius: var(--radius-card); color: var(--text-primary); }
.hl-sidebar__footer:hover { background: var(--sidebar-item-hover); }
.hl-sidebar__user { flex: 1; min-inline-size: 0; display: grid; font-size: 14px; line-height: 18px; font-weight: 500; }
.hl-sidebar__user small { font-size: 12px; font-weight: 400; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; }
.hl-sidebar[data-collapsed="true"] { --_w: var(--sidebar-width-collapsed, 72px); }
.hl-sidebar[data-collapsed="true"] :where(.hl-nav-item__label, .hl-sidebar__label, .hl-sidebar__user, .hl-nav-item .hl-badge, .hl-nav-item__chev, .hl-nav-sub, .hl-sidebar__brand span, .hl-sidebar__footer > .hl-icon) { display: none; }
.hl-sidebar[data-collapsed="true"] :where(.hl-nav-item, .hl-sidebar__brand, .hl-sidebar__footer) { justify-content: center; padding-inline: 0; }
.hl-topbar { display: flex; align-items: center; gap: var(--space-3); block-size: var(--topbar-height, 64px); flex: none; padding-inline: var(--pad-page-x, 40px); background: var(--topbar-bg); border-block-end: var(--border-hairline, 1px) solid var(--topbar-border); z-index: var(--z-sidebar, 200); }
.hl-topbar__spacer { flex: 1; }
.hl-topbar__search { inline-size: min(100%, 320px); }
.hl-context { display: inline-flex; align-items: center; gap: var(--space-3); block-size: var(--control-md, 40px); padding-inline: var(--space-1) var(--space-4); border: 0; border-radius: var(--radius-control); background: var(--bg-sunken); color: var(--text-primary); font-size: 14px; cursor: pointer; }
.hl-context__icon { display: grid; place-items: center; inline-size: 32px; block-size: 32px; border-radius: var(--radius-control); background: var(--bg-raised); }
.hl-context:hover { background: var(--bg-hover); }
.hl-page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--space-6); flex-wrap: wrap; padding-block-end: var(--space-8); border-block-end: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-page-header__text { display: grid; gap: var(--space-2); min-inline-size: 0; }
.hl-page-header__title { margin: 0; font-size: 32px; line-height: 40px; font-weight: 500; letter-spacing: -0.02em; }
[dir="rtl"] .hl-page-header__title { letter-spacing: 0; font-size: 30px; line-height: 46px; font-weight: 600; }
.hl-page-header__desc { margin: 0; font-size: 14px; line-height: 22px; color: var(--text-secondary); }
.hl-page-header__actions { display: flex; align-items: center; gap: var(--space-2); }
.hl-page-header--plain { border: 0; padding-block-end: 0; }
@media (max-width: 1023px) { .hl-shell__content { padding: var(--space-6) var(--space-5); } .hl-topbar { padding-inline: var(--space-5); } }

.hl-badge--up { --_bg: var(--delta-up-bg); --_fg: var(--delta-up-text); } .hl-badge--down { --_bg: var(--delta-down-bg); --_fg: var(--delta-down-text); }


/* ═════════ v2 components ═════════ */
/* ───────── TopNav ───────── */
.hl-topnav { display: flex; align-items: center; gap: var(--space-6); block-size: var(--topnav-height, 72px); padding-inline: var(--pad-page-x, 40px); background: var(--topbar-bg); border-block-end: var(--border-hairline, 1px) solid var(--topbar-border); }
.hl-topnav__brand { display: flex; align-items: center; gap: var(--space-3); color: var(--text-primary); font-size: 18px; font-weight: 600; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; }
.hl-topnav__nav { display: flex; align-items: center; gap: var(--space-1); flex: 1; justify-content: center; min-inline-size: 0; overflow: hidden; }
.hl-topnav__link { display: inline-flex; align-items: center; gap: var(--space-2); block-size: var(--control-md, 40px); padding-inline: var(--space-4); border-radius: var(--radius-control); color: var(--text-secondary); font-size: 14px; font-weight: 500; text-decoration: none; white-space: nowrap; transition: background-color var(--duration-fast, 140ms), color var(--duration-fast, 140ms); }
.hl-topnav__link:hover { background: var(--bg-hover); color: var(--text-primary); }
.hl-topnav__link[aria-current="page"] { background: var(--selected-bg); color: var(--selected-text); }
.hl-topnav__end { display: flex; align-items: center; gap: var(--space-2); }
/* ───────── SideTabs ───────── */
.hl-sidetabs { display: grid; gap: var(--space-1); inline-size: 220px; align-content: start; }
.hl-sidetabs__item { display: flex; align-items: center; gap: var(--space-3); block-size: var(--menu-item-height, 36px); padding-inline: var(--space-3); border-radius: var(--radius-control); color: var(--text-secondary); font-size: 14px; text-decoration: none; }
.hl-sidetabs__item:hover { background: var(--bg-hover); color: var(--text-primary); }
.hl-sidetabs__item[aria-current="page"] { background: var(--bg-sunken); color: var(--text-primary); font-weight: 600; }
/* ───────── Grid ───────── */
.hl-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gap-grid, 24px); }
.hl-col-3 { grid-column: span 3; } .hl-col-4 { grid-column: span 4; } .hl-col-6 { grid-column: span 6; } .hl-col-8 { grid-column: span 8; } .hl-col-9 { grid-column: span 9; } .hl-col-12 { grid-column: span 12; }
.hl-grid--auto { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
@media (max-width: 767px) { .hl-grid > [class*="hl-col-"] { grid-column: span 12; } }
/* ───────── Divider / SectionHeader ───────── */
.hl-divider { display: flex; align-items: center; gap: var(--space-3); margin: 0; border: 0; color: var(--text-muted); font-size: 12px; line-height: 16px; }
.hl-divider::before, .hl-divider::after { content: ""; flex: 1; block-size: var(--border-hairline, 1px); background: var(--border-subtle); }
.hl-divider:empty::after { display: none; }
.hl-divider--vertical { display: inline-block; inline-size: var(--border-hairline, 1px); block-size: 20px; background: var(--border-default); }
.hl-divider--vertical::before, .hl-divider--vertical::after { display: none; }
.hl-section-header { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); flex-wrap: wrap; }
.hl-section-header__title { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; }
.hl-section-header__desc { margin: var(--space-1) 0 0; font-size: 13px; line-height: 20px; color: var(--text-muted); }
.hl-section-header__actions { display: flex; align-items: center; gap: var(--gap-inline, 8px); }
[dir="rtl"] .hl-section-header__title { font-size: 18px; line-height: 30px; }
/* ───────── FilterBar ───────── */
.hl-filterbar { display: flex; align-items: center; gap: var(--space-2); flex-wrap: wrap; }
.hl-filterbar__label { font-size: 13px; color: var(--text-muted); }
.hl-filterbar__spacer { flex: 1; }
.hl-chip--dashed { border-style: dashed; color: var(--text-secondary); background: transparent; }
/* ───────── AuthCard ───────── */
.hl-auth { display: grid; gap: var(--space-6); inline-size: min(100%, var(--auth-width, 400px)); padding: var(--space-8); border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-overlay); background: var(--card-bg); }
.hl-auth__head { display: grid; gap: var(--space-2); }
.hl-auth__title { margin: 0; font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.01em; }
[dir="rtl"] .hl-auth__title { letter-spacing: 0; font-size: 22px; line-height: 36px; font-weight: 600; }
.hl-auth__desc { margin: 0; color: var(--text-secondary); }
.hl-auth__form { display: grid; gap: var(--space-4); }
.hl-auth__row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); font-size: 13px; }
.hl-auth__foot { margin: 0; text-align: center; font-size: 13px; color: var(--text-secondary); }
/* ───────── Stepper ───────── */
.hl-stepper { display: flex; align-items: flex-start; gap: var(--space-3); margin: 0; padding: 0; list-style: none; }
.hl-step { flex: 1; display: grid; gap: var(--space-2); min-inline-size: 0; color: var(--text-muted); font-size: 13px; line-height: 20px; }
.hl-step__top { display: flex; align-items: center; gap: var(--space-3); }
.hl-step__dot { display: grid; place-items: center; inline-size: 28px; block-size: 28px; flex: none; border: var(--border-hairline, 1px) solid var(--border-strong); border-radius: var(--radius-full); background: var(--bg-raised); color: var(--text-secondary); font-size: 12px; font-weight: 600; }
.hl-step__dot > svg { inline-size: 14px; block-size: 14px; fill: none; stroke: currentColor; stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
.hl-step__line { flex: 1; block-size: var(--border-thick, 2px); border-radius: var(--radius-full); background: var(--border-subtle); }
.hl-step:last-child .hl-step__line { visibility: hidden; }
.hl-step__title { color: var(--text-secondary); font-size: 14px; font-weight: 500; }
.hl-step[data-status="done"] .hl-step__dot, .hl-step[aria-current="step"] .hl-step__dot { border-color: var(--selected-bg); background: var(--selected-bg); color: var(--selected-text); }
.hl-step__line { position: relative; overflow: hidden; }
.hl-step__line::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--selected-bg); transform: scaleX(0); transform-origin: left center; transition: transform var(--duration-slow, 360ms) var(--ease-expo, ease); }
[dir="rtl"] .hl-step__line::after { transform-origin: right center; }
.hl-step[data-status="done"] .hl-step__line::after { transform: scaleX(1); }
.hl-stepper--vertical .hl-step__line::after { transform: scaleY(0); transform-origin: center top; }
.hl-stepper--vertical .hl-step[data-status="done"] .hl-step__line::after { transform: scaleY(1); }
.hl-step[data-status="done"] .hl-step__title, .hl-step[aria-current="step"] .hl-step__title { color: var(--text-primary); }
.hl-step[data-status="error"] .hl-step__dot { border-color: var(--danger); background: var(--danger); color: var(--on-danger); }
.hl-stepper--vertical { flex-direction: column; gap: 0; }
.hl-stepper--vertical .hl-step { grid-template-columns: 28px 1fr; column-gap: var(--space-3); row-gap: 0; padding-block-end: var(--space-5); position: relative; }
.hl-stepper--vertical .hl-step__top { display: contents; }
.hl-stepper--vertical .hl-step__line { position: absolute; inset-inline-start: 13px; inset-block: 32px 4px; inline-size: var(--border-thick, 2px); block-size: auto; }
.hl-stepper--vertical .hl-step > :not(.hl-step__top) { grid-column: 2; }
.hl-stepper--vertical .hl-step__title { grid-column: 2; grid-row: 1; align-self: center; }
/* ───────── CommandPalette ───────── */
.hl-palette { display: flex; flex-direction: column; inline-size: min(100%, var(--palette-width, 560px)); border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-overlay); background: var(--menu-bg); box-shadow: var(--shadow-overlay); overflow: hidden; }
.hl-palette__search { display: flex; align-items: center; gap: var(--space-3); block-size: 56px; padding-inline: var(--space-5); border-block-end: var(--border-hairline, 1px) solid var(--border-subtle); color: var(--text-muted); }
.hl-palette__search > input { flex: 1; min-inline-size: 0; border: 0; outline: 0; background: transparent; font-size: 16px; color: var(--text-primary); }
.hl-palette__search > input::placeholder { color: var(--field-placeholder); opacity: 1; }
.hl-palette__list { display: grid; padding: var(--pad-menu, 6px); max-block-size: 360px; overflow: auto; }
.hl-palette__foot { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-3) var(--space-5); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); font-size: 12px; color: var(--text-muted); }
.hl-palette__foot span { display: inline-flex; align-items: center; gap: var(--space-1-5); }
.hl-kbd { display: inline-grid; place-items: center; min-inline-size: 20px; block-size: 20px; padding-inline: var(--space-1-5); border-radius: var(--radius-check); background: var(--kbd-bg); color: var(--kbd-text); font-family: var(--font-mono); font-size: 11px; line-height: 18px; font-weight: 500; direction: ltr; unicode-bidi: isolate; box-shadow: inset 0 -1px 0 var(--border-default); }
.hl-kbd-combo { display: inline-flex; gap: var(--space-1); direction: ltr; }
/* ───────── TreeView ───────── */
.hl-tree, .hl-tree ul { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--space-0-5); }
.hl-tree ul { margin-inline-start: 15px; padding-inline-start: var(--space-2); border-inline-start: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-tree__row { display: flex; align-items: center; gap: var(--space-2); block-size: 32px; padding-inline: var(--space-2); border-radius: var(--radius-item); color: var(--text-secondary); font-size: 14px; cursor: pointer; }
.hl-tree__row:hover { background: var(--bg-hover); color: var(--text-primary); }
.hl-tree__row[aria-selected="true"] { background: var(--bg-sunken); color: var(--text-primary); font-weight: 600; }
.hl-tree__row > .hl-icon:first-child { color: var(--text-muted); transition: transform var(--duration-base, 220ms) var(--ease-standard, ease); }
.hl-tree [aria-expanded="true"] > .hl-tree__row > .hl-icon:first-child { transform: rotate(90deg); }
[dir="rtl"] .hl-tree [aria-expanded="true"] > .hl-tree__row > .hl-icon--flip:first-child { transform: scaleX(-1) rotate(90deg); }
.hl-tree__spacer { inline-size: 16px; flex: none; }
.hl-tree__meta { margin-inline-start: auto; font-size: 12px; color: var(--text-muted); font-weight: 400; }
/* ───────── Link ───────── */
.hl-link { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--link); font-weight: 500; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 3px; transition: color var(--duration-fast, 140ms), text-decoration-color var(--duration-fast, 140ms); border-radius: var(--radius-check); }
.hl-link:hover, .hl-link[data-force="hover"] { color: var(--link-hover); text-decoration-color: currentColor; }
.hl-link--inline { display: inline; font-weight: inherit; text-decoration-color: currentColor; }
.hl-link--quiet { color: var(--text-secondary); } .hl-link--quiet:hover { color: var(--text-primary); }
.hl-link[aria-disabled="true"] { color: var(--text-disabled); pointer-events: none; }
/* ───────── BottomNav ───────── */
.hl-bottomnav { display: flex; align-items: stretch; block-size: var(--bottomnav-height, 64px); padding-inline: var(--space-2); border-block-start: var(--border-hairline, 1px) solid var(--topbar-border); background: var(--topbar-bg); }
.hl-bottomnav__item { flex: 1; display: grid; justify-items: center; align-content: center; gap: var(--space-0-5); min-block-size: var(--touch-min, 44px); color: var(--text-muted); font-size: 11px; line-height: 16px; font-weight: 500; text-decoration: none; position: relative; }
.hl-bottomnav__icon { display: grid; place-items: center; inline-size: 56px; block-size: 28px; border-radius: var(--radius-control); transition: background-color var(--duration-fast, 140ms); position: relative; }
.hl-bottomnav__item[aria-current="page"] { color: var(--text-primary); }
.hl-bottomnav__item[aria-current="page"] .hl-bottomnav__icon { background: var(--selected-bg); color: var(--selected-text); }
/* ───────── ButtonGroup ───────── */
.hl-btn-join { display: inline-flex; }
.hl-btn-join > .hl-btn { border-radius: 0; }
.hl-btn-join > .hl-btn + .hl-btn { margin-inline-start: -1px; }
.hl-btn-join > .hl-btn:first-child { border-start-start-radius: var(--radius-control); border-end-start-radius: var(--radius-control); }
.hl-btn-join > .hl-btn:last-child { border-start-end-radius: var(--radius-control); border-end-end-radius: var(--radius-control); }
.hl-btn-join > .hl-btn[aria-pressed="true"] { background: var(--selected-bg); border-color: var(--selected-bg); color: var(--selected-text); z-index: 1; }
.hl-btn-join--split > .hl-btn + .hl-btn { margin-inline-start: 1px; --_px: var(--space-3); }
/* ───────── CopyButton ───────── */
.hl-copy { display: inline-flex; align-items: center; gap: var(--space-2); max-inline-size: 100%; block-size: var(--control-md, 40px); padding-inline: var(--pad-field-x, 16px) var(--space-1); border-radius: var(--radius-field); background: var(--field-bg-soft); }
.hl-copy__value { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--font-mono); font-size: 13px; direction: ltr; color: var(--text-primary); }
.hl-copy[data-copied="true"] .hl-btn { --_bg: var(--success); --_bg-hover: var(--success); --_fg: var(--on-success); }

/* ───────── Textarea counter / NumberInput / Password strength ───────── */
.hl-field__foot { display: flex; justify-content: space-between; gap: var(--space-3); }
.hl-field__count { font-size: 12px; line-height: 16px; color: var(--field-hint); font-variant-numeric: tabular-nums; }
.hl-number { padding-inline-end: var(--space-1); }
.hl-number > input { text-align: start; font-variant-numeric: tabular-nums; }
.hl-number__btns { display: inline-flex; gap: var(--space-0-5); }
.hl-strength { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-1); }
.hl-strength > i { block-size: 4px; border-radius: var(--radius-full); background: var(--progress-track); }
.hl-strength[data-level="1"] > i:nth-child(-n+1) { background: var(--danger); } .hl-strength[data-level="2"] > i:nth-child(-n+2) { background: var(--warning); }
.hl-strength[data-level="3"] > i:nth-child(-n+3) { background: var(--info); } .hl-strength[data-level="4"] > i { background: var(--chart-positive); }
/* ───────── OTPInput ───────── */
.hl-otp { display: inline-flex; gap: var(--space-2); direction: ltr; }
.hl-otp > input { inline-size: var(--otp-cell, 48px); block-size: 56px; padding: 0; border: var(--border-hairline, 1px) solid var(--field-border); border-radius: var(--radius-field-area); background: var(--field-bg); color: var(--field-text); font-size: 20px; font-weight: 500; text-align: center; outline: 0; transition: border-color var(--duration-fast, 140ms), box-shadow var(--duration-fast, 140ms); }
.hl-otp > input:hover { border-color: var(--field-border-hover); }
.hl-otp > input:focus-visible, .hl-otp > input[data-force="focus"] { border-color: var(--field-border-focus); box-shadow: var(--shadow-focus); }
.hl-otp[aria-invalid="true"] > input { border-color: var(--field-border-invalid); }
.hl-otp__sep { align-self: center; inline-size: 8px; block-size: 2px; border-radius: var(--radius-full); background: var(--border-strong); }
/* ───────── Slider ───────── */
.hl-slider { --_a: 0%; --_b: 50%; position: relative; block-size: 20px; display: flex; align-items: center; }
.hl-slider__track { position: relative; flex: 1; block-size: var(--progress-height, 6px); border-radius: var(--radius-full); background: var(--progress-track); }
.hl-slider__fill { position: absolute; inset-block: 0; inset-inline-start: var(--_a); inline-size: calc(var(--_b) - var(--_a)); border-radius: inherit; background: var(--progress-fill); }
.hl-slider__thumb { position: absolute; inset-block-start: 50%; inset-inline-start: var(--_b); inline-size: 20px; block-size: 20px; margin-block-start: -10px; margin-inline-start: -10px; border: 0; border-radius: var(--radius-full); background: var(--switch-thumb); box-shadow: var(--shadow-thumb); cursor: grab; transition: transform var(--duration-fast, 140ms) var(--ease-spring, ease); }
.hl-slider__thumb:hover { transform: scale(var(--scale-hover, 1.04)); }
.hl-slider__thumb--a { inset-inline-start: var(--_a); }
.hl-slider__thumb > .hl-tooltip { position: absolute; inset-block-end: 28px; inset-inline-start: 50%; transform: translateX(-50%); white-space: nowrap; }
[dir="rtl"] .hl-slider__thumb > .hl-tooltip { transform: translateX(50%); }
.hl-slider--ink .hl-slider__fill { background: var(--selected-bg); }
.hl-slider[aria-disabled="true"] { opacity: var(--opacity-disabled, 0.5); pointer-events: none; }
.hl-slider-row { display: grid; gap: var(--space-3); }
.hl-slider-row__top, .hl-slider-row__scale { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-secondary); }
.hl-slider-row__scale { font-size: 12px; color: var(--text-muted); }
/* ───────── Calendar / DatePicker ───────── */
.hl-calendar { display: grid; gap: var(--space-3); inline-size: max-content; padding: var(--space-4); border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-popover); background: var(--menu-bg); box-shadow: var(--shadow-popover); }
.hl-calendar__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); font-size: 14px; font-weight: 600; }
.hl-calendar__grid { display: grid; grid-template-columns: repeat(7, var(--calendar-day, 36px)); row-gap: var(--space-0-5); }
.hl-calendar__dow { display: grid; place-items: center; block-size: 28px; font-size: 12px; color: var(--text-muted); }
.hl-day { display: grid; place-items: center; inline-size: var(--calendar-day, 36px); block-size: var(--calendar-day, 36px); padding: 0; border: 0; border-radius: var(--radius-full); background: none; color: var(--text-primary); font-size: 13px; cursor: pointer; }
.hl-day:hover { background: var(--bg-hover); }
.hl-day[data-outside] { color: var(--text-muted); }
.hl-day:disabled { color: var(--text-disabled); text-decoration: line-through; cursor: not-allowed; background: none; }
.hl-day[aria-current="date"] { box-shadow: inset 0 0 0 1px var(--border-strong); font-weight: 600; }
.hl-day[aria-selected="true"] { background: var(--selected-bg); color: var(--selected-text); font-weight: 600; box-shadow: none; }
.hl-day[data-in-range] { border-radius: 0; background: var(--brand-subtle); }
.hl-day[data-range-start], .hl-day[data-range-end] { background: var(--selected-bg); border-radius: var(--radius-full); }
.hl-day[data-range-start] { border-start-end-radius: 0; border-end-end-radius: 0; } .hl-day[data-range-end] { border-start-start-radius: 0; border-end-start-radius: 0; }
.hl-calendar__foot { display: flex; justify-content: space-between; gap: var(--space-2); padding-block-start: var(--space-3); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-daterange { display: inline-flex; border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-popover); background: var(--menu-bg); box-shadow: var(--shadow-popover); overflow: hidden; }
.hl-daterange > .hl-calendar { border: 0; box-shadow: none; border-radius: 0; }
.hl-daterange__presets { display: grid; align-content: start; gap: var(--space-0-5); min-inline-size: 148px; padding: var(--space-3); border-inline-end: var(--border-hairline, 1px) solid var(--border-subtle); }
/* ───────── Combobox / TagInput ───────── */
.hl-menu__item mark { background: none; color: inherit; font-weight: 700; }
.hl-menu__empty { padding: var(--space-4) var(--space-3); font-size: 13px; color: var(--text-muted); text-align: center; }
.hl-taginput { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-1-5); min-block-size: var(--control-md, 40px); padding: var(--space-1) var(--space-2); border: var(--border-hairline, 1px) solid var(--field-border); border-radius: var(--radius-field-area); background: var(--field-bg); }
.hl-taginput:focus-within, .hl-taginput[data-force="focus"] { border-color: var(--field-border-focus); box-shadow: var(--shadow-focus); }
.hl-taginput > input { flex: 1; min-inline-size: 80px; block-size: 30px; padding-inline: var(--space-1-5); border: 0; outline: 0; background: transparent; font-size: 14px; }
.hl-taginput > input:focus-visible { box-shadow: none !important; }
.hl-taginput .hl-chip { block-size: 28px; cursor: default; }
/* ───────── FileUpload ───────── */
.hl-dropzone { display: grid; justify-items: center; gap: var(--space-2); padding: var(--space-8) var(--space-6); border: var(--border-dashed, 1.5px) dashed var(--border-strong); border-radius: var(--radius-field-area); background: var(--field-bg); color: var(--text-secondary); text-align: center; font-size: 14px; cursor: pointer; transition: background-color var(--duration-fast, 140ms), border-color var(--duration-fast, 140ms); }
.hl-dropzone:hover { border-color: var(--field-border-hover); }
.hl-dropzone[data-drag="true"] { border-color: var(--brand); border-style: solid; background: var(--brand-subtle); color: var(--text-primary); }
.hl-dropzone small { font-size: 12px; color: var(--text-muted); }
.hl-file { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3); border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-popover); background: var(--card-bg); }
.hl-file__icon { display: grid; place-items: center; inline-size: 40px; block-size: 40px; flex: none; border-radius: var(--radius-item); background: var(--bg-sunken); color: var(--text-secondary); }
.hl-file__body { flex: 1; min-inline-size: 0; display: grid; gap: var(--space-1); font-size: 14px; line-height: 20px; }
.hl-file__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.hl-file__meta { font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-file[data-status="error"] { border-color: var(--danger-text); } .hl-file[data-status="error"] .hl-file__meta { color: var(--danger-text); }
/* ───────── Rating ───────── */
.hl-rating { display: inline-flex; align-items: center; gap: var(--space-0-5); color: var(--border-default); }
.hl-rating > button, .hl-rating > span { display: grid; padding: 2px; border: 0; background: none; color: inherit; cursor: pointer; border-radius: var(--radius-check); }
.hl-rating svg { inline-size: 20px; block-size: 20px; fill: currentColor; stroke: none; }
.hl-rating [data-on] { color: var(--warning); }
.hl-rating--ink [data-on] { color: var(--text-primary); }
.hl-rating > .hl-rating__value { cursor: default; color: var(--text-secondary); margin-inline-start: var(--space-2); font-size: 13px; color: var(--text-secondary); }
/* ───────── ChoiceCard ───────── */
.hl-choice { position: relative; display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--pad-card-compact, 16px); border: var(--border-hairline, 1px) solid var(--border-default); border-radius: var(--radius-card); background: var(--card-bg); cursor: pointer; transition: border-color var(--duration-fast, 140ms), box-shadow var(--duration-fast, 140ms); }
.hl-choice:hover { border-color: var(--border-strong); }
.hl-choice > input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: inherit; }
.hl-choice:has(input:checked) { border-color: var(--selected-bg); box-shadow: inset 0 0 0 1px var(--selected-bg); }
.hl-choice:has(input:focus-visible) { box-shadow: var(--shadow-focus); }
.hl-choice:has(input:disabled) { opacity: var(--opacity-disabled, 0.5); cursor: not-allowed; }
.hl-choice__body { flex: 1; min-inline-size: 0; display: grid; gap: var(--space-1); font-size: 14px; line-height: 20px; }
.hl-choice__title { font-weight: 600; } .hl-choice__desc { font-size: 13px; color: var(--text-secondary); }
.hl-choice__end { font-size: 14px; font-weight: 600; white-space: nowrap; }
.hl-choice .hl-check__box { border-radius: var(--radius-full); }
.hl-choice:has(input:checked) .hl-check__box { background: var(--selected-bg); border-color: var(--selected-bg); color: var(--selected-text); }
/* ───────── InputGroup ───────── */
.hl-input-group { display: flex; }
.hl-input-group > * { border-radius: 0; }
.hl-input-group > * + * { margin-inline-start: -1px; }
.hl-input-group > :first-child { border-start-start-radius: var(--radius-field); border-end-start-radius: var(--radius-field); }
.hl-input-group > :last-child { border-start-end-radius: var(--radius-field); border-end-end-radius: var(--radius-field); }
.hl-input-group > .hl-input { flex: 1; min-inline-size: 0; }
.hl-input-group > .hl-input:focus-within { z-index: 1; }
.hl-addon { display: inline-flex; align-items: center; gap: var(--space-2); padding-inline: var(--pad-field-x, 16px); border: var(--border-hairline, 1px) solid var(--field-border); background: var(--bg-sunken); color: var(--text-secondary); font-size: 14px; white-space: nowrap; }
/* ───────── FormSection ───────── */
.hl-form-section { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--space-8); padding-block: var(--space-8); border-block-end: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-form-section__title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; }
.hl-form-section__desc { margin: var(--space-1) 0 0; font-size: 13px; line-height: 20px; color: var(--text-muted); }
.hl-form-section__fields { display: grid; gap: var(--space-5); }
.hl-form-actions { display: flex; justify-content: flex-end; gap: var(--gap-inline, 8px); padding-block-start: var(--space-6); }
@media (max-width: 767px) { .hl-form-section { grid-template-columns: 1fr; gap: var(--space-4); } }
/* ───────── InlineEdit ───────── */
.hl-inline-edit { display: inline-flex; align-items: center; gap: var(--space-2); min-block-size: var(--control-sm, 32px); padding-inline: var(--space-2); margin-inline: calc(var(--space-2) * -1); border: 0; border-radius: var(--radius-item); background: none; color: var(--text-primary); font: inherit; cursor: text; }
.hl-inline-edit > .hl-icon { color: var(--text-muted); opacity: 0; transition: opacity var(--duration-fast, 140ms); }
.hl-inline-edit:hover, .hl-inline-edit[data-force="hover"] { background: var(--bg-hover); }
.hl-inline-edit:hover > .hl-icon, .hl-inline-edit[data-force="hover"] > .hl-icon { opacity: 1; }
.hl-inline-edit-form { display: inline-flex; align-items: center; gap: var(--space-1-5); }
/* ───────── SwatchPicker ───────── */
.hl-swatches { display: inline-flex; gap: var(--space-2); flex-wrap: wrap; }
.hl-swatch { position: relative; display: grid; place-items: center; inline-size: 32px; block-size: 32px; border-radius: var(--radius-full); background: var(--_c); color: #ffffff; cursor: pointer; }
.hl-swatch > input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: inherit; }
.hl-swatch > svg { inline-size: 16px; block-size: 16px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
.hl-swatch:has(input:checked) { box-shadow: 0 0 0 2px var(--bg-surface), 0 0 0 4px var(--text-primary); }
.hl-swatch:has(input:checked) > svg { opacity: 1; }
.hl-swatch:has(input:focus-visible) { box-shadow: var(--shadow-focus); }
.hl-swatch--light { color: #0b0b0d; }

/* ───────── List ───────── */
.hl-list { display: grid; margin: 0; padding: 0; list-style: none; }
.hl-list__item { display: flex; align-items: center; gap: var(--space-3); min-block-size: var(--row-height, 56px); padding: var(--space-2) var(--space-3); border-block-start: var(--border-hairline, 1px) solid var(--table-border); color: var(--text-primary); text-decoration: none; }
.hl-list__item:first-child { border-block-start: 0; }
a.hl-list__item:hover, .hl-list--interactive .hl-list__item:hover { background: var(--table-row-hover); }
.hl-list__body { flex: 1; min-inline-size: 0; display: grid; font-size: 14px; line-height: 20px; }
.hl-list__title { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-list__desc { font-size: 13px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-list__end { display: flex; align-items: center; gap: var(--space-2); font-size: 13px; color: var(--text-secondary); white-space: nowrap; }
.hl-list--card { border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-card); background: var(--card-bg); overflow: hidden; }
.hl-list--card .hl-list__item { padding-inline: var(--pad-card-compact, 16px); }
/* ───────── DescriptionList ───────── */
.hl-dl { display: grid; grid-template-columns: minmax(120px, 1fr) minmax(0, 2fr); margin: 0; font-size: 14px; line-height: 22px; }
.hl-dl > dt { padding-block: var(--space-3); border-block-start: var(--border-hairline, 1px) solid var(--table-border); color: var(--text-muted); }
.hl-dl > dd { margin: 0; padding-block: var(--space-3); border-block-start: var(--border-hairline, 1px) solid var(--table-border); color: var(--text-primary); min-inline-size: 0; }
.hl-dl > :is(dt, dd):nth-child(-n+2) { border-block-start: 0; }
.hl-dl--stack { grid-template-columns: 1fr; } .hl-dl--stack > dt { padding-block-end: 0; font-size: 12px; } .hl-dl--stack > dd { border: 0; padding-block-start: var(--space-0-5); }
.hl-dl--stack > dt:first-child + dd { border: 0; }
/* ───────── Timeline ───────── */
.hl-timeline { display: grid; margin: 0; padding: 0; list-style: none; }
.hl-timeline__item { position: relative; display: grid; grid-template-columns: 28px minmax(0, 1fr); column-gap: var(--space-3); padding-block-end: var(--space-5); }
.hl-timeline__item::before { content: ""; position: absolute; inset-inline-start: 13px; inset-block: 30px 2px; inline-size: var(--border-thick, 2px); border-radius: var(--radius-full); background: var(--border-subtle); }
.hl-timeline__item:last-child { padding-block-end: 0; } .hl-timeline__item:last-child::before { display: none; }
.hl-timeline__dot { display: grid; place-items: center; inline-size: 28px; block-size: 28px; border-radius: var(--radius-full); background: var(--bg-sunken); color: var(--text-secondary); }
.hl-timeline__dot--brand { background: var(--brand); color: var(--on-brand); } .hl-timeline__dot--success { background: var(--success); color: var(--on-success); } .hl-timeline__dot--danger { background: var(--danger); color: var(--on-danger); } .hl-timeline__dot--ink { background: var(--bg-inverse); color: var(--text-inverse); }
.hl-timeline__body { display: grid; gap: var(--space-1); padding-block-start: 3px; font-size: 14px; line-height: 22px; min-inline-size: 0; }
.hl-timeline__body b { font-weight: 600; }
.hl-timeline__time { font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-timeline__quote { margin: var(--space-1) 0 0; padding: var(--space-3); border-radius: var(--radius-popover); background: var(--bg-sunken); color: var(--text-secondary); font-size: 13px; line-height: 20px; }
/* ───────── Accordion ───────── */
.hl-accordion { display: grid; border-block: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-accordion__item + .hl-accordion__item { border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); }
.hl-accordion__trigger { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); inline-size: 100%; padding: var(--space-4) 0; border: 0; background: none; color: var(--text-primary); font-size: 15px; line-height: 22px; font-weight: 500; text-align: start; cursor: pointer; list-style: none; }
.hl-accordion__trigger::-webkit-details-marker { display: none; }
.hl-accordion__trigger > .hl-icon { color: var(--text-muted); transition: transform var(--duration-base, 220ms) var(--ease-standard, ease); }
.hl-accordion__item[open] > .hl-accordion__trigger > .hl-icon { transform: rotate(180deg); }
.hl-accordion__trigger:hover { color: var(--brand-text); }
.hl-accordion__panel { padding-block-end: var(--space-5); color: var(--text-secondary); font-size: 14px; line-height: 22px; max-inline-size: 68ch; }
.hl-accordion--card { border: 0; gap: var(--space-2); }
.hl-accordion--card .hl-accordion__item { border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-card); background: var(--card-bg); padding-inline: var(--pad-card-compact, 16px); }
/* ───────── CodeBlock ───────── */
.hl-code { border-radius: var(--radius-card); background: var(--code-bg); color: var(--code-text); overflow: hidden; direction: ltr; text-align: left; }
.hl-code__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4); border-block-end: var(--border-hairline, 1px) solid var(--border-default); font-size: 12px; color: var(--text-muted); font-family: var(--font-mono); }
.hl-code pre { margin: 0; padding: var(--space-4); overflow: auto; font-family: var(--font-mono); font-size: 13px; line-height: 20px; }
.hl-code .t-k { color: var(--brand-text); } .hl-code .t-s { color: var(--success-text); } .hl-code .t-c { color: var(--text-muted); } .hl-code .t-n { color: var(--info-text); }
.hl-code-inline { padding: 1px var(--space-1-5); border-radius: var(--radius-check); background: var(--code-bg); color: var(--code-text); font-family: var(--font-mono); font-size: 0.92em; direction: ltr; unicode-bidi: isolate; }
/* ───────── UserCell ───────── */
.hl-user { display: inline-flex; align-items: center; gap: var(--space-3); min-inline-size: 0; }
.hl-user__text { display: grid; min-inline-size: 0; font-size: 14px; line-height: 20px; }
.hl-user__name { font-weight: 500; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-user__meta { font-size: 12px; line-height: 16px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* ───────── Comment ───────── */
.hl-comment { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: var(--space-3); }
.hl-comment__head { display: flex; align-items: baseline; gap: var(--space-2); font-size: 14px; }
.hl-comment__head b { font-weight: 600; } .hl-comment__head time { font-size: 12px; color: var(--text-muted); }
.hl-comment__text { margin: var(--space-1) 0 0; color: var(--text-secondary); font-size: 14px; line-height: 22px; }
.hl-comment__actions { display: flex; gap: var(--space-3); margin-block-start: var(--space-2); font-size: 13px; }
.hl-comment--reply { margin-inline-start: 52px; margin-block-start: var(--space-4); }
.hl-composer { display: grid; gap: var(--space-2); padding: var(--space-3); border: var(--border-hairline, 1px) solid var(--field-border); border-radius: var(--radius-card); background: var(--field-bg); }
.hl-composer:focus-within { border-color: var(--field-border-focus); box-shadow: var(--shadow-focus); }
.hl-composer > textarea { min-block-size: 48px; padding: var(--space-1); border: 0; outline: 0; resize: none; background: transparent; font-size: 14px; line-height: 22px; }
.hl-composer > textarea:focus-visible { box-shadow: none !important; }
.hl-composer__bar { display: flex; align-items: center; gap: var(--space-1); }
/* ───────── Kanban ───────── */
.hl-kanban { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(240px, 1fr); gap: var(--space-4); overflow-x: auto; align-items: start; }
.hl-kanban__col { display: grid; gap: var(--space-2); padding: var(--space-3); border-radius: var(--radius-card); background: var(--bg-sunken); }
.hl-kanban__head { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-1) var(--space-1) var(--space-2); font-size: 13px; font-weight: 600; }
.hl-kanban__head > :last-child { margin-inline-start: auto; }
.hl-kcard { display: grid; gap: var(--space-3); padding: var(--space-3); border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-popover); background: var(--card-bg); cursor: grab; transition: box-shadow var(--duration-fast, 140ms), transform var(--duration-fast, 140ms); }
.hl-kcard:hover { box-shadow: var(--shadow-card-hover); }
.hl-kcard[data-dragging="true"] { box-shadow: var(--shadow-popover); transform: rotate(2deg); cursor: grabbing; }
.hl-kcard__title { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; }
.hl-kcard__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); font-size: 12px; color: var(--text-muted); }
.hl-kcard__meta { display: inline-flex; align-items: center; gap: var(--space-1); }
.hl-kanban__drop { block-size: 56px; border: var(--border-dashed, 1.5px) dashed var(--border-strong); border-radius: var(--radius-popover); }
/* ───────── PricingCard ───────── */
.hl-plan { display: flex; flex-direction: column; gap: var(--space-5); padding: var(--pad-card, 24px); border: var(--border-hairline, 1px) solid var(--card-border); border-radius: var(--radius-overlay); background: var(--card-bg); }
.hl-plan__name { display: flex; align-items: center; justify-content: space-between; font-size: 16px; font-weight: 600; }
.hl-plan__price { display: flex; align-items: baseline; gap: var(--space-2); font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.02em; }
[dir="rtl"] .hl-plan__price { letter-spacing: 0; font-size: 32px; }
.hl-plan__price small { font-size: 13px; font-weight: 400; letter-spacing: 0; color: var(--text-muted); }
.hl-plan__list { display: grid; gap: var(--space-3); margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 20px; flex: 1; }
.hl-plan__list li { display: flex; gap: var(--space-2); align-items: flex-start; }
.hl-plan__list .hl-icon { color: var(--success-text); margin-block-start: 2px; }
.hl-plan--featured { border-color: var(--bg-inverse); background: var(--bg-inverse); color: var(--text-inverse); }
.hl-plan--featured .hl-plan__price small { color: inherit; opacity: 0.72; } .hl-plan--featured .hl-plan__list .hl-icon { color: var(--accent); }
.hl-plan--featured .hl-btn { --_bg: var(--accent); --_bg-hover: var(--accent-hover); --_bg-active: var(--accent-hover); --_fg: var(--on-accent); }
/* ───────── StatusDot ───────── */
.hl-dot { display: inline-flex; align-items: center; gap: var(--space-2); font-size: 14px; line-height: 20px; color: var(--text-primary); }
.hl-dot::before { content: ""; inline-size: 8px; block-size: 8px; flex: none; border-radius: var(--radius-full); background: var(--border-strong); }
.hl-dot--success::before { background: var(--chart-positive); } .hl-dot--warning::before { background: var(--warning); } .hl-dot--danger::before { background: var(--danger); } .hl-dot--info::before { background: var(--info); } .hl-dot--brand::before { background: var(--brand); }
.hl-dot--pulse::before { box-shadow: 0 0 0 0 currentColor; color: var(--chart-positive); }
@media (prefers-reduced-motion: no-preference) { .hl-dot--pulse[data-live="true"]::before { animation: hl-pulse 1.6s var(--ease-standard, ease) infinite; } } /* allowed loop: only while the state is live */
@keyframes hl-pulse { 70% { box-shadow: 0 0 0 6px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
/* ───────── ProgressRing ───────── */
.hl-ring { --_v: 0; --_s: 64px; position: relative; display: inline-grid; place-items: center; inline-size: var(--_s); block-size: var(--_s); font-size: 14px; font-weight: 600; }
.hl-ring > svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; transform: rotate(-90deg); }
.hl-ring circle { fill: none; stroke-width: 3.5; stroke: var(--progress-track); }
.hl-ring circle + circle { stroke: var(--progress-fill); stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--_v)); transition: stroke-dashoffset var(--duration-slower, 600ms) var(--ease-standard, ease); }
.hl-ring--sm { --_s: 40px; font-size: 11px; } .hl-ring--lg { --_s: 96px; font-size: 20px; font-weight: 500; }
.hl-ring--ink circle + circle { stroke: var(--bg-inverse); } .hl-ring--success circle + circle { stroke: var(--chart-positive); } .hl-ring--danger circle + circle { stroke: var(--danger); }
/* ───────── RankList ───────── */
.hl-rank { display: grid; gap: var(--space-1); margin: 0; padding: 0; list-style: none; }
.hl-rank__item { --_v: 0; position: relative; display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); block-size: 36px; padding-inline: var(--space-3); border-radius: var(--radius-item); font-size: 14px; isolation: isolate; }
.hl-rank__item::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--brand-subtle); z-index: -1; transform: scaleX(calc(var(--_v) / 100)); transform-origin: left center; }
[dir="rtl"] .hl-rank__item::before { transform-origin: right center; }
.hl-rank__item b { font-weight: 500; font-variant-numeric: tabular-nums; }
.hl-rank--neutral .hl-rank__item::before { background: var(--bg-sunken); }
/* ───────── ProfileHeader ───────── */
.hl-profile { display: flex; align-items: center; gap: var(--space-5); flex-wrap: wrap; }
.hl-profile .hl-avatar { --_s: var(--avatar-xl, 80px); }
.hl-profile__text { flex: 1; min-inline-size: 0; display: grid; gap: var(--space-1); }
.hl-profile__name { margin: 0; display: flex; align-items: center; gap: var(--space-2); font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.01em; }
[dir="rtl"] .hl-profile__name { letter-spacing: 0; font-size: 22px; line-height: 36px; font-weight: 600; }
.hl-profile__meta { display: flex; flex-wrap: wrap; gap: var(--space-4); font-size: 13px; color: var(--text-secondary); }
.hl-profile__meta span { display: inline-flex; align-items: center; gap: var(--space-1-5); }
.hl-profile__actions { display: flex; gap: var(--gap-inline, 8px); }

/* ───────── Charts (shared marks) ───────── */
.hl-viz { display: grid; gap: var(--space-3); min-inline-size: 0; }
.hl-viz > svg { display: block; inline-size: 100%; block-size: auto; overflow: visible; }
.hl-viz text { fill: var(--text-muted); font-family: var(--font-sans); font-size: 11px; }
.v-1 { fill: var(--chart-1); } .v-2 { fill: var(--chart-2); } .v-3 { fill: var(--chart-3); } .v-4 { fill: var(--chart-4); } .v-5 { fill: var(--chart-5); } .v-muted { fill: var(--chart-bar-muted); }
.v-s1, .v-s2, .v-s3, .v-s4, .v-s5, .v-smuted, .v-track, .v-spos, .v-sneg { fill: none; stroke-width: var(--border-thick, 2px); stroke-linecap: round; stroke-linejoin: round; }
.v-s1 { stroke: var(--chart-1); } .v-s2 { stroke: var(--chart-2); } .v-s3 { stroke: var(--chart-3); } .v-s4 { stroke: var(--chart-4); } .v-s5 { stroke: var(--chart-5); } .v-smuted { stroke: var(--chart-line-muted); stroke-width: 1px; } .v-spos { stroke: var(--chart-positive); } .v-sneg { stroke: var(--chart-negative); }
.v-track { stroke: var(--progress-track); } .v-grid { stroke: var(--chart-grid); stroke-width: 1px; fill: none; }
.v-dash { stroke-dasharray: 4 4; }
.v-seq-0 { fill: var(--bg-sunken); } .v-seq-1 { fill: var(--chart-seq-1); } .v-seq-2 { fill: var(--chart-seq-2); } .v-seq-3 { fill: var(--chart-seq-3); } .v-seq-4 { fill: var(--chart-seq-4); } .v-seq-5 { fill: var(--chart-seq-5); }
.hl-viz-legend { display: flex; flex-wrap: wrap; gap: var(--space-4); margin: 0; padding: 0; list-style: none; font-size: 13px; color: var(--text-secondary); }
.hl-viz-legend li { display: inline-flex; align-items: center; gap: var(--space-2); }
.hl-viz-legend i { inline-size: 10px; block-size: 10px; border-radius: 3px; background: var(--_c, var(--chart-1)); }
.hl-viz-legend b { color: var(--text-primary); font-weight: 500; font-variant-numeric: tabular-nums; }
.hl-viz-legend--stack { display: grid; gap: var(--space-2); } .hl-viz-legend--stack li { justify-content: space-between; } .hl-viz-legend--stack li > span { display: inline-flex; align-items: center; gap: var(--space-2); }
/* ───────── Sparkline ───────── */
.hl-spark { display: inline-block; inline-size: 96px; block-size: 28px; overflow: visible; vertical-align: middle; }
.hl-spark--lg { inline-size: 160px; block-size: 40px; }
/* ───────── Donut / Gauge ───────── */
.hl-donut { position: relative; display: grid; place-items: center; inline-size: 168px; block-size: 168px; }
.hl-donut > svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; transform: rotate(-90deg); }
.hl-donut circle { fill: none; stroke-width: 5; stroke-linecap: butt; }
.v-sother { fill: none; stroke: var(--chart-bar-muted); }
.hl-donut__center { display: grid; justify-items: center; }
.hl-donut__center b { font-size: 28px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; }
.hl-donut__center span { font-size: 12px; color: var(--text-muted); }
.hl-gauge { position: relative; display: grid; justify-items: center; inline-size: 220px; }
.hl-gauge > svg { inline-size: 100%; block-size: auto; overflow: visible; }
.hl-gauge path { fill: none; stroke-width: 12; stroke-linecap: round; }
.hl-gauge__value { position: absolute; inset-block-end: 0; display: grid; justify-items: center; }
.hl-gauge__value b { font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.02em; }
.hl-gauge__value span { font-size: 12px; color: var(--text-muted); }
/* ───────── Heatmap ───────── */
.hl-heat { display: grid; gap: var(--space-3); }
.hl-heat__grid { display: grid; grid-template-columns: 32px repeat(24, minmax(0, 1fr)); gap: 3px; align-items: center; font-size: 11px; color: var(--text-muted); }
.hl-heat__cell { aspect-ratio: 1; border-radius: 3px; background: var(--bg-sunken); }
.hl-heat__cell[data-l="1"] { background: var(--chart-seq-1); } .hl-heat__cell[data-l="2"] { background: var(--chart-seq-2); } .hl-heat__cell[data-l="3"] { background: var(--chart-seq-3); } .hl-heat__cell[data-l="4"] { background: var(--chart-seq-4); } .hl-heat__cell[data-l="5"] { background: var(--chart-seq-5); }
.hl-heat__hour { grid-column: span 3; }
.hl-heat__scale { display: flex; align-items: center; gap: var(--space-1); justify-content: flex-end; font-size: 11px; color: var(--text-muted); }
.hl-heat__scale .hl-heat__cell { inline-size: 12px; }

/* ───────── Banner ───────── */
.hl-banner { --_bg: var(--bg-inverse); --_fg: var(--text-inverse); display: flex; align-items: center; justify-content: center; gap: var(--space-3); min-block-size: 44px; padding: var(--space-2) var(--pad-page-x, 40px); background: var(--_bg); color: var(--_fg); font-size: 14px; line-height: 20px; }
.hl-banner__text { min-inline-size: 0; } .hl-banner a { color: inherit; font-weight: 600; text-underline-offset: 3px; }
.hl-banner > .hl-btn { --_bg: transparent; --_bg-hover: transparent; --_fg: inherit; margin-inline-start: auto; }
.hl-banner > .hl-banner__text { margin-inline-start: auto; }
.hl-banner--brand { --_bg: var(--brand); --_fg: var(--on-brand); } .hl-banner--warning { --_bg: var(--warning); --_fg: var(--on-warning); } .hl-banner--danger { --_bg: var(--danger); --_fg: var(--on-danger); } .hl-banner--accent { --_bg: var(--accent); --_fg: var(--on-accent); }
.hl-banner--inset { border-radius: var(--radius-popover); justify-content: flex-start; padding-inline: var(--space-4); } .hl-banner--inset > .hl-banner__text { margin-inline-start: 0; }
/* ───────── Spinner / LoadingOverlay ───────── */
.hl-spinner--lg { inline-size: 32px; block-size: 32px; border-width: 3px; } .hl-spinner--brand { color: var(--brand); }
.hl-loading { display: inline-flex; align-items: center; gap: var(--space-3); font-size: 14px; color: var(--text-secondary); }
.hl-dots { display: inline-flex; gap: 4px; } .hl-dots > i { inline-size: 6px; block-size: 6px; border-radius: var(--radius-full); background: currentColor; animation: hl-bounce 1s var(--ease-standard, ease) infinite; }
.hl-dots > i:nth-child(2) { animation-delay: 0.12s; } .hl-dots > i:nth-child(3) { animation-delay: 0.24s; }
@keyframes hl-bounce { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-4px); opacity: 1; } }
.hl-loading-overlay { position: relative; }
.hl-loading-overlay > :first-child { opacity: var(--opacity-loading, 0.6); pointer-events: none; filter: saturate(0.6); }
.hl-loading-overlay__veil { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; gap: var(--space-3); border-radius: inherit; font-size: 14px; color: var(--text-primary); }
/* ───────── Popover / HoverCard / Coachmark ───────── */
.hl-popover { display: grid; gap: var(--space-3); inline-size: var(--popover-width, 320px); max-inline-size: 100%; padding: var(--space-4); border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-popover); background: var(--menu-bg); color: var(--text-primary); box-shadow: var(--shadow-popover); z-index: var(--z-dropdown, 300); font-size: 14px; line-height: 22px; }
.hl-popover__title { margin: 0; font-size: 14px; font-weight: 600; }
.hl-popover__text { margin: 0; color: var(--text-secondary); font-size: 13px; line-height: 20px; }
.hl-popover__actions { display: flex; justify-content: flex-end; gap: var(--gap-inline, 8px); }
.hl-popover__stats { display: flex; gap: var(--space-5); font-size: 13px; color: var(--text-muted); } .hl-popover__stats b { color: var(--text-primary); font-weight: 600; }
.hl-coach { background: var(--bg-inverse); border-color: var(--bg-inverse); color: var(--text-inverse); }
.hl-coach .hl-popover__text { color: inherit; opacity: 0.8; }
.hl-coach__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); font-size: 12px; }
.hl-coach .hl-btn { --_bg: var(--bg-surface); --_bg-hover: var(--bg-hover); --_bg-active: var(--bg-hover); --_fg: var(--text-primary); }
.hl-coach .hl-btn--ghost { --_bg: transparent; --_bg-hover: transparent; --_fg: inherit; }
.hl-coach__dots { display: inline-flex; gap: 4px; } .hl-coach__dots i { inline-size: 6px; block-size: 6px; border-radius: var(--radius-full); background: currentColor; opacity: 0.35; } .hl-coach__dots i[data-on] { opacity: 1; inline-size: 16px; }
/* ───────── BottomSheet ───────── */
.hl-sheet { display: flex; flex-direction: column; gap: var(--space-4); inline-size: min(100%, var(--sheet-max, 640px)); padding: var(--space-3) var(--pad-overlay, 24px) var(--pad-overlay, 24px); border-start-start-radius: var(--radius-overlay); border-start-end-radius: var(--radius-overlay); background: var(--overlay-surface); color: var(--text-primary); box-shadow: var(--shadow-overlay); }
.hl-sheet__grabber { align-self: center; inline-size: 36px; block-size: 4px; border-radius: var(--radius-full); background: var(--border-strong); }
.hl-sheet__title { margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; }
.hl-sheet__actions { display: grid; gap: var(--space-2); }
.hl-sheet .hl-menu__item { block-size: var(--touch-min, 44px); }
/* ───────── ConfirmDialog ───────── */
.hl-confirm { display: grid; justify-items: center; gap: var(--space-3); padding: var(--space-8) var(--pad-overlay, 24px) var(--pad-overlay, 24px); text-align: center; }
.hl-confirm__icon { display: grid; place-items: center; inline-size: 56px; block-size: 56px; border-radius: var(--radius-full); background: var(--danger-subtle); color: var(--danger-text); }
.hl-confirm__icon--warning { background: var(--warning-subtle); color: var(--warning-text); } .hl-confirm__icon--brand { background: var(--brand-subtle); color: var(--brand-text); }
.hl-confirm__actions { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gap-inline, 8px); inline-size: 100%; margin-block-start: var(--space-3); }
/* ───────── NotificationPanel ───────── */
.hl-notifs { display: flex; flex-direction: column; inline-size: 380px; max-inline-size: 100%; border: var(--border-hairline, 1px) solid var(--menu-border); border-radius: var(--radius-popover); background: var(--menu-bg); box-shadow: var(--shadow-popover); overflow: hidden; }
.hl-notifs__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); padding: var(--space-4) var(--space-4) var(--space-2); font-size: 16px; font-weight: 600; }
.hl-notifs .hl-tabs { padding-inline: var(--space-4); }
.hl-notif { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); font-size: 14px; line-height: 20px; color: var(--text-primary); text-decoration: none; }
.hl-notif:first-of-type { border-block-start: 0; }
.hl-notif:hover { background: var(--menu-item-hover); }
.hl-notif__time { display: block; margin-block-start: var(--space-0-5); font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-notif__dot { inline-size: 8px; block-size: 8px; margin-block-start: 6px; border-radius: var(--radius-full); background: var(--brand); }
.hl-notif[data-read="true"] { color: var(--text-secondary); } .hl-notif[data-read="true"] .hl-notif__dot { visibility: hidden; }
.hl-notifs__foot { padding: var(--space-2); border-block-start: var(--border-hairline, 1px) solid var(--border-subtle); }
/* ───────── ErrorState ───────── */
.hl-error { display: grid; justify-items: center; gap: var(--space-4); padding: var(--space-16) var(--space-6); text-align: center; }
.hl-error__code { font-size: 120px; line-height: 1; font-weight: 500; letter-spacing: -0.04em; color: var(--text-primary); font-variant-numeric: tabular-nums; }
.hl-error__code span { color: var(--brand); }
.hl-error__title { margin: 0; font-size: 24px; line-height: 32px; font-weight: 500; }
[dir="rtl"] .hl-error__title { font-size: 22px; line-height: 36px; font-weight: 600; }
.hl-error__text { margin: 0; max-inline-size: 46ch; color: var(--text-secondary); }
.hl-error__actions { display: flex; gap: var(--gap-inline, 8px); margin-block-start: var(--space-2); }
/* ───────── OnboardingChecklist ───────── */
.hl-checklist { display: grid; gap: var(--space-1); margin: 0; padding: 0; list-style: none; }
.hl-checklist__item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3); border-radius: var(--radius-popover); font-size: 14px; line-height: 20px; }
.hl-checklist__item:hover { background: var(--bg-hover); }
.hl-checklist__mark { display: grid; place-items: center; inline-size: 24px; block-size: 24px; flex: none; border: var(--border-hairline, 1px) solid var(--border-strong); border-radius: var(--radius-full); color: transparent; }
.hl-checklist__mark > svg { inline-size: 14px; block-size: 14px; fill: none; stroke: currentColor; stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
.hl-checklist__body { flex: 1; min-inline-size: 0; display: grid; } .hl-checklist__body small { font-size: 12px; line-height: 16px; color: var(--text-muted); }
.hl-checklist__item[data-done="true"] .hl-checklist__mark { border-color: var(--success); background: var(--success); color: var(--on-success); }
.hl-checklist__item[data-done="true"] .hl-checklist__body > span { color: var(--text-muted); text-decoration: line-through; }
.hl-checklist__item[aria-current="step"] { background: var(--bg-sunken); }


/* ═════════ v3 signature layer: bento tiles, discs, figures ═════════ */
:root { --hl-dir: 1; } [dir="rtl"] { --hl-dir: -1; } [dir="ltr"] { --hl-dir: 1; } /* multiply horizontal motion by this */
/* ───────── BentoGrid / Tile ───────── */
.hl-bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: minmax(var(--tile-row, 132px), auto); grid-auto-flow: dense; gap: var(--gap-bento, 12px); padding: var(--gap-bento, 12px); border-radius: calc(var(--radius-tile) + var(--gap-bento, 12px)); background: var(--bg-canvas); }
.hl-b-2 { grid-column: span 2; } .hl-b-3 { grid-column: span 3; } .hl-b-4 { grid-column: span 4; } .hl-b-5 { grid-column: span 5; } .hl-b-6 { grid-column: span 6; } .hl-b-7 { grid-column: span 7; } .hl-b-8 { grid-column: span 8; } .hl-b-9 { grid-column: span 9; } .hl-b-12 { grid-column: span 12; }
.hl-b-r2 { grid-row: span 2; } .hl-b-r3 { grid-row: span 3; }
@media (max-width: 1023px) { .hl-bento > [class*="hl-b-"] { grid-column: span 6; } } @media (max-width: 639px) { .hl-bento > [class*="hl-b-"] { grid-column: span 12; } }
.hl-tile { --_bg: var(--tile-bg); --_fg: var(--text-primary); position: relative; display: flex; flex-direction: column; gap: var(--space-3); min-inline-size: 0; padding: var(--pad-tile, 20px); border-radius: var(--radius-tile); background: var(--_bg); color: var(--_fg); }
.hl-tile--quiet { --_bg: var(--tile-quiet-bg); } .hl-tile--ink { --_bg: var(--tile-ink-bg); --_fg: var(--tile-ink-text); } .hl-tile--brand { --_bg: var(--brand); --_fg: var(--on-brand); } .hl-tile--accent { --_bg: var(--accent); --_fg: var(--on-accent); }
.hl-tile--ghost { --_bg: transparent; border: var(--border-dashed, 1.5px) dashed var(--border-strong); align-items: center; justify-content: center; color: var(--text-secondary); }
.hl-tile--center { align-items: center; justify-content: center; text-align: center; }
.hl-tile--split { padding: 0; gap: var(--space-0-5); background: transparent; }
.hl-tile--split > .hl-tile { flex: 1; border-radius: var(--radius-tile-inner); }
.hl-tile--split > .hl-tile:first-child { border-start-start-radius: var(--radius-tile); border-start-end-radius: var(--radius-tile); } .hl-tile--split > .hl-tile:last-child { border-end-start-radius: var(--radius-tile); border-end-end-radius: var(--radius-tile); }
.hl-tile__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); }
.hl-tile__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; }
.hl-tile__label { font-size: 13px; line-height: 20px; color: var(--text-muted); }
.hl-tile--ink .hl-tile__label, .hl-tile--brand .hl-tile__label, .hl-tile--accent .hl-tile__label { color: inherit; opacity: 0.72; }
.hl-tile__grow { flex: 1; }
.hl-tile__foot { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--space-3); }
.hl-icon-disc { display: grid; place-items: center; inline-size: var(--disc-md, 36px); block-size: var(--disc-md, 36px); flex: none; border-radius: var(--radius-full); background: var(--disc-bg); color: var(--text-secondary); }
.hl-tile--ink .hl-icon-disc { background: var(--gauge-track); color: inherit; }
.hl-pill-select { display: inline-flex; align-items: center; gap: var(--space-1-5); block-size: var(--control-sm, 32px); padding-inline: var(--space-3); border: var(--border-hairline, 1px) solid var(--ring-border); border-radius: var(--radius-full); background: transparent; color: inherit; font-size: 12px; font-weight: 500; cursor: pointer; }
/* ───────── Figure (unit accent) ───────── */
.hl-figure { display: inline-flex; align-items: baseline; gap: 0.18em; font-size: 28px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
[dir="rtl"] .hl-figure { letter-spacing: 0; }
.hl-figure__unit { color: var(--unit-accent); font-weight: 500; } .hl-figure__unit--sm { font-size: 0.5em; color: var(--text-muted); letter-spacing: 0; }
.hl-tile--ink .hl-figure__unit { color: var(--gauge-arc); } .hl-tile--brand .hl-figure__unit, .hl-tile--accent .hl-figure__unit { color: inherit; opacity: 0.7; }
.hl-figure--lg { font-size: 40px; line-height: 46px; } .hl-figure--xl { font-size: 56px; line-height: 60px; letter-spacing: -0.03em; }
/* ───────── RingButton / CtaButton ───────── */
.hl-ring-btn { position: relative; display: inline-grid; place-items: center; inline-size: var(--disc-lg, 48px); block-size: var(--disc-lg, 48px); flex: none; padding: 0; border: var(--border-hairline, 1px) solid var(--ring-border); border-radius: var(--radius-full); background: transparent; color: var(--text-primary); cursor: pointer; transition: border-color var(--duration-fast, 140ms) var(--ease-standard, ease), background-color var(--duration-fast, 140ms) var(--ease-standard, ease), transform var(--duration-micro, 100ms) var(--ease-standard, ease); }
.hl-ring-btn:hover { border-color: var(--text-primary); } .hl-ring-btn:active { transform: scale(var(--scale-press, 0.97)); }
.hl-ring-btn--solid { border-color: transparent; background: var(--tile-bg); } .hl-ring-btn--ink { border-color: transparent; background: var(--bg-inverse); color: var(--text-inverse); }
.hl-ring-btn--sm { inline-size: var(--disc-md, 36px); block-size: var(--disc-md, 36px); } .hl-ring-btn--lg { inline-size: 64px; block-size: 64px; }
.hl-ring-btn > .hl-icon { transition: transform var(--duration-base, 220ms) var(--ease-expo, ease); }
.hl-ring-btn[data-mi="turn"]:hover > .hl-icon { transform: rotate(90deg); } .hl-ring-btn[data-mi="tilt"]:hover > .hl-icon { transform: translate(calc(2px * var(--hl-dir)), -2px); }
.hl-cta { display: inline-flex; align-items: center; gap: var(--space-4); block-size: var(--control-lg, 48px); padding-inline: var(--pad-control-x-lg, 24px) var(--space-1-5); border: 0; border-radius: var(--radius-control); background: var(--button-primary-bg); color: var(--button-primary-text); font-size: 15px; font-weight: 500; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform var(--duration-micro, 100ms) var(--ease-standard, ease); }
.hl-cta__disc { display: grid; place-items: center; inline-size: 36px; block-size: 36px; border-radius: var(--radius-full); background: var(--button-primary-text); color: var(--button-primary-bg); transition: transform var(--duration-base, 220ms) var(--ease-expo, ease); }
.hl-cta:hover .hl-cta__disc { transform: translateX(calc(var(--travel-sm, 4px) * var(--hl-dir))); } .hl-cta:active { transform: scale(var(--scale-press, 0.97)); }
.hl-cta--brand { background: var(--button-brand-bg); color: var(--button-brand-text); } .hl-cta--brand .hl-cta__disc { background: var(--button-brand-text); color: var(--button-brand-bg); }
.hl-cta--accent { background: var(--accent); color: var(--on-accent); } .hl-cta--accent .hl-cta__disc { background: var(--on-accent); color: var(--accent); }
.hl-cta--md { block-size: var(--control-md, 40px); font-size: 14px; padding-inline-start: var(--pad-control-x, 20px); } .hl-cta--md .hl-cta__disc { inline-size: 30px; block-size: 30px; }
/* ───────── FloatingRail ───────── */
.hl-rail { display: inline-flex; flex-direction: column; align-items: center; gap: var(--space-1-5); padding: var(--space-1-5); border-radius: var(--radius-full); background: var(--tile-bg); }
.hl-rail--row { flex-direction: row; }
.hl-rail__sep { inline-size: 20px; block-size: var(--border-hairline, 1px); background: var(--border-default); } .hl-rail--row .hl-rail__sep { inline-size: var(--border-hairline, 1px); block-size: 20px; }
.hl-rail__btn { display: grid; place-items: center; inline-size: 40px; block-size: 40px; padding: 0; border: 0; border-radius: var(--radius-full); background: none; color: var(--text-secondary); cursor: pointer; transition: background-color var(--duration-fast, 140ms), color var(--duration-fast, 140ms), transform var(--duration-micro, 100ms); }
.hl-rail__btn:hover { background: var(--bg-hover); color: var(--text-primary); } .hl-rail__btn:active { transform: scale(var(--scale-press, 0.97)); }
.hl-rail__btn[aria-pressed="true"], .hl-rail__btn[aria-current="page"] { background: var(--selected-bg); color: var(--selected-text); }
.hl-rail__grow { flex: 1; min-block-size: var(--space-6); }
/* ───────── DateDisc / HeroBand ───────── */
.hl-datedisc { display: inline-flex; align-items: center; gap: var(--space-4); }
.hl-datedisc__num { display: grid; place-items: center; inline-size: var(--datedisc, 88px); block-size: var(--datedisc, 88px); flex: none; border: var(--border-hairline, 1px) solid var(--ring-border); border-radius: var(--radius-full); font-size: 28px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
[dir="rtl"] .hl-datedisc__num { letter-spacing: 0; }
.hl-datedisc__text { display: grid; font-size: 16px; line-height: 22px; font-weight: 500; } .hl-datedisc__text span { color: var(--text-muted); font-weight: 400; }
.hl-datedisc--sm .hl-datedisc__num { inline-size: 56px; block-size: 56px; font-size: 20px; }
.hl-hero { display: flex; align-items: center; justify-content: space-between; gap: var(--space-8); flex-wrap: wrap; padding: var(--space-8) var(--pad-page-x, 40px); border-radius: var(--radius-tile); background: var(--bg-surface); }
.hl-hero__start { display: flex; align-items: center; gap: var(--space-5); flex-wrap: wrap; }
.hl-hero__ask { flex: 1; min-inline-size: 280px; max-inline-size: 560px; display: flex; align-items: center; gap: var(--space-5); }
.hl-hero__lines { flex: 1; min-inline-size: 0; display: grid; }
.hl-hero__title { margin: 0; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.02em; }
[dir="rtl"] .hl-hero__title { letter-spacing: 0; font-size: 34px; line-height: 52px; font-weight: 600; }
.hl-hero__prompt { inline-size: 100%; padding: 0; border: 0; outline: 0; background: transparent; color: var(--text-primary); caret-color: var(--brand); font-size: 32px; line-height: 44px; font-weight: 400; letter-spacing: -0.02em; }
[dir="rtl"] .hl-hero__prompt { letter-spacing: 0; font-size: 28px; line-height: 48px; }
.hl-hero__prompt::placeholder { color: var(--text-muted); opacity: 1; } .hl-hero__prompt:focus-visible { box-shadow: none !important; }
.hl-hero__ask:focus-within .hl-ring-btn { border-color: var(--focus-ring); }
/* ───────── OrbitGauge ───────── */
.hl-orbit { --_v: 0; position: relative; display: grid; place-items: center; inline-size: var(--gauge, 168px); block-size: var(--gauge, 168px); flex: none; border-radius: var(--radius-full); background: var(--tile-ink-bg); color: var(--tile-ink-text); }
.hl-orbit > svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; transform: rotate(-90deg); }
.hl-orbit circle { fill: none; stroke-linecap: round; }
.hl-orbit .o-ticks { stroke: var(--gauge-track); stroke-width: 1.2; stroke-dasharray: 0.4 2.1; stroke-linecap: butt; }
.hl-orbit .o-track { stroke: var(--gauge-track); stroke-width: 3; }
.hl-orbit .o-value { stroke: var(--gauge-arc); stroke-width: 3; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--_v)); }
.hl-orbit__text { display: grid; justify-items: center; } .hl-orbit__text b { font-size: 28px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; } .hl-orbit__text span { font-size: 12px; opacity: 0.72; }
.hl-orbit--sm { --gauge: 112px; } .hl-orbit--sm .hl-orbit__text b { font-size: 20px; line-height: 24px; }
/* ───────── DotMatrix ───────── */
.hl-dots-grid { --_cols: 10; display: grid; grid-template-columns: repeat(var(--_cols), 10px); gap: 5px; }
.hl-dots-grid > i { inline-size: 10px; block-size: 10px; border-radius: var(--radius-full); background: var(--chart-bar-muted); }
.hl-dots-grid > i[data-on] { background: var(--chart-1); } .hl-dots-grid > i[data-now] { background: var(--accent); box-shadow: 0 0 0 2px var(--chart-2); }
.hl-dots-grid--ink > i[data-on] { background: var(--chart-2); }
.hl-tile--ink .hl-dots-grid > i { background: var(--gauge-track); } .hl-tile--ink .hl-dots-grid > i[data-on] { background: var(--gauge-arc); }
/* ───────── RingStack ───────── */
.hl-ringstack { position: relative; inline-size: 168px; block-size: 168px; flex: none; }
.hl-ringstack > svg { inline-size: 100%; block-size: 100%; transform: rotate(-90deg); overflow: visible; }
.hl-ringstack circle { fill: none; stroke-width: 9; stroke-linecap: round; stroke: var(--progress-track); }
.hl-ringstack .r-1 { stroke: var(--chart-1); } .hl-ringstack .r-2 { stroke: var(--chart-2); } .hl-ringstack .r-3 { stroke: var(--chart-5); }
.hl-ringstack [class^="r-"] { stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--_v, 0)); }
.hl-ringstack__center { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; font-size: 12px; color: var(--text-muted); } .hl-ringstack__center b { font-size: 20px; line-height: 24px; font-weight: 500; color: var(--text-primary); }
/* ───────── WaveBars ───────── */
.hl-wave { display: flex; align-items: center; gap: 5px; block-size: 72px; direction: ltr; }
.hl-wave > i { flex: 1; max-inline-size: 6px; block-size: var(--_h, 40%); border-radius: var(--radius-full); background: var(--chart-bar-muted); transform-origin: center; transition: background-color var(--duration-fast, 140ms), transform var(--duration-fast, 140ms) var(--ease-expo, ease); }
.hl-wave > i[data-on] { background: var(--chart-1); } .hl-wave > i[data-ink] { background: var(--chart-2); }
.hl-wave > i:hover { background: var(--chart-1); }
.hl-tile--ink .hl-wave > i { background: var(--gauge-track); } .hl-tile--ink .hl-wave > i[data-on] { background: var(--gauge-arc); }
/* ───────── MilestoneTrack ───────── */
.hl-milestones { position: relative; block-size: 96px; direction: ltr; }
.hl-milestones::before { content: ""; position: absolute; inset-inline: 0; inset-block-end: 12px; block-size: var(--border-hairline, 1px); background: repeating-linear-gradient(90deg, var(--border-strong) 0 1px, transparent 1px 12px); block-size: 6px; opacity: 0.6; }
.hl-milestone { position: absolute; inset-block-end: 12px; inset-inline-start: var(--_x, 0%); display: grid; justify-items: center; transform: translateX(-50%); }
.hl-milestone__flag { padding: 2px var(--space-2); border-radius: var(--radius-full); background: var(--bg-sunken); color: var(--text-secondary); font-size: 11px; line-height: 16px; font-weight: 600; white-space: nowrap; }
.hl-milestone__stem { inline-size: var(--border-thick, 2px); block-size: var(--_h, 28px); border-radius: var(--radius-full); background: var(--border-strong); }
.hl-milestone::after { content: ""; inline-size: 8px; block-size: 8px; margin-block-start: -4px; border-radius: var(--radius-full); background: var(--border-strong); box-shadow: 0 0 0 3px var(--tile-bg); }
.hl-milestone[data-on] .hl-milestone__flag { background: var(--brand); color: var(--on-brand); } .hl-milestone[data-on] .hl-milestone__stem, .hl-milestone[data-on]::after { background: var(--brand); }
.hl-milestone[data-next] .hl-milestone__flag { background: transparent; box-shadow: inset 0 0 0 1px var(--border-strong); } .hl-milestone[data-next] .hl-milestone__stem { background: repeating-linear-gradient(0deg, var(--border-strong) 0 3px, transparent 3px 6px); }
/* ───────── ScaleRating ───────── */
.hl-scale { display: inline-flex; gap: var(--space-2); }
.hl-scale__btn { display: grid; place-items: center; inline-size: var(--rate-disc, 44px); block-size: var(--rate-disc, 44px); padding: 0; border: var(--border-hairline, 1px) solid var(--ring-border); border-radius: var(--radius-full); background: var(--tile-bg); color: var(--text-secondary); cursor: pointer; transition: transform var(--duration-fast, 140ms) var(--ease-spring, ease), background-color var(--duration-fast, 140ms), border-color var(--duration-fast, 140ms); }
.hl-scale__btn > i { inline-size: var(--_d, 6px); block-size: var(--_d, 6px); border-radius: var(--radius-full); background: currentColor; transition: transform var(--duration-base, 220ms) var(--ease-spring, ease); }
.hl-scale__btn:nth-child(1) { --_d: 6px; } .hl-scale__btn:nth-child(2) { --_d: 10px; } .hl-scale__btn:nth-child(3) { --_d: 14px; } .hl-scale__btn:nth-child(4) { --_d: 18px; } .hl-scale__btn:nth-child(5) { --_d: 22px; }
.hl-scale__btn:hover { transform: scale(var(--scale-hover, 1.04)); border-color: var(--text-primary); color: var(--text-primary); }
.hl-scale__btn[aria-checked="true"] { border-color: var(--selected-bg); background: var(--selected-bg); color: var(--gauge-arc); } .hl-scale__btn[aria-checked="true"] > i { transform: scale(1.1); }
.hl-scale-row { display: grid; gap: var(--space-2); justify-items: start; } .hl-scale-row__ends { display: flex; justify-content: space-between; inline-size: 100%; font-size: 12px; color: var(--text-muted); }
/* ───────── DashPager ───────── */
.hl-dash-pager { display: inline-flex; align-items: center; gap: 2px; }
.hl-dash-pager > button { inline-size: 16px; block-size: 16px; padding: 0; border: 0; background: none; cursor: pointer; display: grid; place-items: center; }
.hl-dash-pager > button::before { content: ""; inline-size: 16px; block-size: 5px; border-radius: var(--radius-full); background: var(--border-strong); transform: scaleX(0.32); transition: transform var(--duration-base, 220ms) var(--ease-expo, ease), background-color var(--duration-fast, 140ms); }
.hl-dash-pager > button[aria-current="true"]::before { transform: scaleX(1); background: var(--text-primary); }
.hl-tile--ink .hl-dash-pager > button[aria-current="true"]::before { background: currentColor; }
/* ───────── SlideToggle (sliding thumb) ───────── */
.hl-slide { --_n: 3; --_i: 0; position: relative; display: inline-grid; grid-template-columns: repeat(var(--_n), minmax(64px, 1fr)); padding: 4px; border-radius: var(--radius-control); background: var(--bg-sunken); isolation: isolate; }
.hl-slide::before { content: ""; position: absolute; inset-block: 4px; inset-inline-start: 4px; inline-size: calc((100% - 8px) / var(--_n)); border-radius: var(--radius-control); background: var(--selected-bg); z-index: -1; transform: translateX(calc(var(--_i) * 100% * var(--hl-dir))); transition: transform var(--duration-slow, 360ms) var(--ease-expo, ease); }
.hl-slide > button { block-size: var(--control-sm, 32px); padding-inline: var(--space-3); border: 0; border-radius: var(--radius-control); background: none; color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer; transition: color var(--duration-base, 220ms); white-space: nowrap; }
.hl-slide > button[aria-pressed="true"] { color: var(--selected-text); }
.hl-slide:has(> :nth-child(2)[aria-pressed="true"]) { --_i: 1; } .hl-slide:has(> :nth-child(3)[aria-pressed="true"]) { --_i: 2; } .hl-slide:has(> :nth-child(4)[aria-pressed="true"]) { --_i: 3; } .hl-slide:has(> :nth-child(5)[aria-pressed="true"]) { --_i: 4; }
/* ───────── NotchCard ───────── */
.hl-notch { --_ground: var(--bg-canvas); position: relative; }
.hl-notch__btn { position: absolute; inset-block-end: -6px; inset-inline-end: -6px; box-shadow: 0 0 0 6px var(--_ground); }
.hl-notch > .hl-tile { block-size: 100%; }
/* ───────── PromoTile pattern ───────── */
.hl-promo { overflow: hidden; }
.hl-promo__pattern { position: absolute; inset-block: 0; inset-inline-end: 0; inline-size: 46%; opacity: 0.22; pointer-events: none; }
[dir="rtl"] .hl-promo__pattern { transform: scaleX(-1); }
.hl-promo__pattern rect { fill: currentColor; }
.hl-promo > :not(.hl-promo__pattern) { position: relative; max-inline-size: 60%; }
.hl-tile > :is(.hl-cta, .hl-btn, .hl-slide, .hl-scale, .hl-pill-select, .hl-icon-disc, .hl-figure, .hl-dots-grid) { align-self: flex-start; } .hl-tile--center > * { align-self: center; }


/* ═════════ v3 micro-interaction layer ═════════
   Budget: transform and opacity only (plus colour). No width/height/top/left, no filter, no blur, no box-shadow animation.
   Hover effects are gated by (hover: hover); everything is gated by prefers-reduced-motion. */
@media (prefers-reduced-motion: no-preference) {
  /* check mark draws itself */
  .hl-check__box > svg > path { stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset var(--duration-base, 220ms) var(--ease-expo, ease) 40ms; }
  .hl-check > input:checked + .hl-check__box > svg > path { stroke-dashoffset: 0; }
  .hl-check > input:checked + .hl-check__box { animation: hl-pop var(--duration-base, 220ms) var(--ease-spring, ease); }
  .hl-check--radio .hl-check__box::after { transform: scale(0); transition: transform var(--duration-base, 220ms) var(--ease-spring, ease); }
  .hl-check--radio > input:checked + .hl-check__box::after { transform: scale(1); }
  /* switch thumb squashes while pressed */
  .hl-switch__track::after { transition: margin var(--duration-base, 220ms) var(--ease-spring, ease), transform var(--duration-micro, 100ms) var(--ease-standard, ease); }
  .hl-switch:active .hl-switch__track::after { transform: scaleX(1.18); }
  /* counts and delta badges pop in once */
  .hl-badge--count, .hl-badge--up, .hl-badge--down { animation: hl-pop var(--duration-slow, 360ms) var(--ease-spring, ease) both; }
  /* unread dot pings three times, then rests */
  .hl-btn__dot::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: inherit; animation: hl-ping 1.4s var(--ease-expo, ease) 3; }
  /* entrance helpers: add data-reveal to a parent, --i to children */
  [data-reveal] > * { animation: hl-rise var(--duration-slower, 600ms) var(--ease-expo, ease) both; animation-delay: calc(var(--i, 0) * var(--stagger-step, 40ms)); }
  .hl-dots-grid[data-reveal] > i { animation-name: hl-dot; animation-duration: var(--duration-slow, 360ms); }
  .hl-wave[data-reveal] > i { animation-name: hl-grow-y; }
  .hl-orbit .o-value, .hl-ringstack [class^="r-"], .hl-ring circle + circle { animation: hl-draw var(--duration-slower, 600ms) var(--ease-expo, ease) both; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .hl-nav-item > .hl-icon:first-child, .hl-sidetabs__item > .hl-icon, .hl-menu__item > .hl-icon:first-child { transition: transform var(--duration-fast, 140ms) var(--ease-expo, ease); }
  .hl-nav-item:hover > .hl-icon:first-child, .hl-sidetabs__item:hover > .hl-icon, .hl-menu__item:hover > .hl-icon:first-child { transform: translateX(calc(var(--travel-xs, 2px) * var(--hl-dir))); }
  .hl-btn > .hl-icon, .hl-link > .hl-icon { transition: transform var(--duration-fast, 140ms) var(--ease-expo, ease); }
  .hl-btn:hover > .hl-icon:last-child:not(:first-child), .hl-link:hover > .hl-icon { transform: translateX(calc(var(--travel-xs, 2px) * var(--hl-dir))); }
  [dir="rtl"] .hl-btn:hover > .hl-icon--flip:last-child:not(:first-child), [dir="rtl"] .hl-link:hover > .hl-icon--flip { transform: scaleX(-1) translateX(var(--travel-xs, 2px)); }
  .hl-btn:hover > [data-mi="ring"], .hl-ring-btn[data-mi="ring"]:hover > .hl-icon { animation: hl-wiggle var(--duration-slower, 600ms) var(--ease-standard, ease); transform-origin: 50% 10%; }
  .hl-tile--interactive { transition: transform var(--duration-base, 220ms) var(--ease-expo, ease); cursor: pointer; }
  .hl-tile--interactive:hover { transform: translateY(calc(var(--travel-sm, 4px) * -1)); }
  .hl-tile--interactive:active { transform: scale(0.99); }
  .hl-avatar-group > .hl-avatar { transition: transform var(--duration-fast, 140ms) var(--ease-expo, ease); } .hl-avatar-group > .hl-avatar:hover { transform: translateY(calc(var(--travel-xs, 2px) * -1)); z-index: 1; }
  .hl-chip, .hl-pager__item, .hl-seg__item, .hl-topnav__link { transition: transform var(--duration-micro, 100ms) var(--ease-standard, ease), background-color var(--duration-fast, 140ms), color var(--duration-fast, 140ms), border-color var(--duration-fast, 140ms); }
  .hl-chip:active, .hl-pager__item:active, .hl-seg__item:active, .hl-topnav__link:active, .hl-nav-item:active { transform: scale(var(--scale-press, 0.97)); }
}
@keyframes hl-pop { 0% { transform: scale(0.6); opacity: 0; } 60% { transform: scale(var(--scale-pop, 1.18)); opacity: 1; } 100% { transform: scale(1); } }
@keyframes hl-ping { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(2.6); opacity: 0; } }
@keyframes hl-rise { from { transform: translateY(var(--travel-lg, 16px)); opacity: 0; } }
@keyframes hl-dot { from { transform: scale(0); opacity: 0; } }
@keyframes hl-grow-y { from { transform: scaleY(0.1); opacity: 0; } }
@keyframes hl-draw { from { stroke-dashoffset: 100; } }
@keyframes hl-wiggle { 20% { transform: rotate(14deg); } 40% { transform: rotate(-10deg); } 60% { transform: rotate(6deg); } 80% { transform: rotate(-3deg); } }

/* ═════════ open / close — keyed on Base UI's attributes ═════════
   Base UI sets [data-starting-style] for the first frame after mount and [data-ending-style] while closing,
   then unmounts when the transition ends; [data-open] / [data-closed] mark the settled states.
   Popups also expose --transform-origin (the trigger side). Transitions, not keyframes, so a close can interrupt an open. */
:where(.hl-menu, .hl-popover, .hl-calendar, .hl-daterange, .hl-notifs, .hl-tooltip, .hl-palette, .hl-modal, .hl-drawer, .hl-sheet, .hl-toast, .hl-overlay) { transform-origin: var(--transform-origin, center); }
@media (prefers-reduced-motion: no-preference) {
  :where(.hl-menu, .hl-popover, .hl-calendar, .hl-daterange, .hl-notifs) { transition: opacity var(--duration-base, 220ms) var(--ease-enter, ease), transform var(--duration-base, 220ms) var(--ease-enter, ease); }
  :where(.hl-menu, .hl-popover, .hl-calendar, .hl-daterange, .hl-notifs)[data-starting-style] { opacity: 0; transform: scale(0.96); }
  :where(.hl-menu, .hl-popover, .hl-calendar, .hl-daterange, .hl-notifs)[data-ending-style] { opacity: 0; transition-duration: var(--duration-fast, 140ms); transition-timing-function: var(--ease-exit, ease); }
  .hl-tooltip { transition: opacity var(--duration-fast, 140ms) var(--ease-standard, ease), transform var(--duration-fast, 140ms) var(--ease-standard, ease); }
  .hl-tooltip[data-starting-style], .hl-tooltip[data-ending-style] { opacity: 0; transform: translateY(var(--travel-sm, 4px)); }
  .hl-tooltip[data-side="top"][data-starting-style] { transform: translateY(var(--travel-sm, 4px)); } .hl-tooltip[data-side="bottom"][data-starting-style] { transform: translateY(calc(var(--travel-sm, 4px) * -1)); }
  .hl-overlay { transition: opacity var(--duration-base, 220ms) var(--ease-standard, ease); } .hl-overlay[data-starting-style], .hl-overlay[data-ending-style] { opacity: 0; }
  :where(.hl-modal, .hl-palette) { transition: opacity var(--duration-slow, 360ms) var(--ease-enter, ease), transform var(--duration-slow, 360ms) var(--ease-enter, ease); }
  :where(.hl-modal, .hl-palette)[data-starting-style] { opacity: 0; transform: scale(0.96); }
  :where(.hl-modal, .hl-palette)[data-ending-style] { opacity: 0; transform: scale(0.98); transition-duration: var(--duration-base, 220ms); transition-timing-function: var(--ease-exit, ease); }
  .hl-drawer { transition: transform var(--duration-slow, 360ms) var(--ease-enter, ease); }
  .hl-drawer[data-starting-style], .hl-drawer[data-ending-style] { transform: translateX(calc((100% + var(--gap-bento, 12px)) * var(--hl-dir))); }
  .hl-drawer[data-side="start"][data-starting-style], .hl-drawer[data-side="start"][data-ending-style] { transform: translateX(calc((100% + var(--gap-bento, 12px)) * var(--hl-dir) * -1)); }
  .hl-drawer[data-ending-style] { transition-duration: var(--duration-base, 220ms); transition-timing-function: var(--ease-exit, ease); }
  .hl-sheet { transition: transform var(--duration-slow, 360ms) var(--ease-enter, ease); } .hl-sheet[data-starting-style], .hl-sheet[data-ending-style] { transform: translateY(100%); }
  .hl-toast { transition: opacity var(--duration-base, 220ms) var(--ease-enter, ease), transform var(--duration-base, 220ms) var(--ease-enter, ease); }
  .hl-toast[data-starting-style] { opacity: 0; transform: translateY(var(--travel-md, 8px)); } .hl-toast[data-ending-style] { opacity: 0; transition-duration: var(--duration-fast, 140ms); }
}

/* ═════════ the three documented layout animations (MOTION.md rule 1, exceptions) ═════════
   1. Disclosure: Accordion and Collapsible panels animate height through Base UI's --accordion-panel-height / --collapsible-panel-height.
   2. Dismissal: Alert and Banner fade out first, then their wrapper collapses with grid-template-rows 1fr → 0fr, then they are removed.
   3. Sidebar collapse: inline-size between sidebar-width and sidebar-width-collapsed (see .hl-sidebar).
   Each runs once, on a user action, on one element at a time; nothing else in Diako animates layout. */
@media (prefers-reduced-motion: no-preference) {
  .hl-accordion__panel { block-size: var(--accordion-panel-height, auto); overflow: hidden; transition: block-size var(--duration-base, 220ms) var(--ease-standard, ease); }
  .hl-accordion__panel[data-starting-style], .hl-accordion__panel[data-ending-style] { block-size: 0; }
  .hl-collapse { display: grid; grid-template-rows: 1fr; transition: grid-template-rows var(--duration-base, 220ms) var(--ease-standard, ease) var(--duration-fast, 140ms), opacity var(--duration-fast, 140ms) var(--ease-exit, ease); }
  .hl-collapse > * { min-block-size: 0; overflow: hidden; }
  .hl-collapse[data-dismissing="true"] { grid-template-rows: 0fr; opacity: 0; }
}
.hl-collapse[data-dismissing="true"] { visibility: hidden; transition-property: grid-template-rows, opacity, visibility; }

/* ═════════ entrance and state references for the MOTION.md catalogue ═════════ */
@media (prefers-reduced-motion: no-preference) {
  .hl-field__error { animation: hl-rise-sm var(--duration-base, 220ms) var(--ease-expo, ease) both; }
  .hl-empty[data-reveal] { animation: hl-rise-md var(--duration-base, 220ms) var(--ease-expo, ease) both; }
  .hl-empty[data-reveal] > * { animation: none; }
  .hl-rank[data-reveal] > .hl-rank__item::before { animation: hl-grow-x var(--duration-slow, 360ms) var(--ease-expo, ease) both; animation-delay: calc(var(--i, 0) * var(--stagger-step, 40ms)); }
  .hl-rank[data-reveal] > * { animation: none; }
  .hl-milestones[data-reveal] .hl-milestone__stem { transform-origin: center bottom; animation: hl-grow-y var(--duration-base, 220ms) var(--ease-expo, ease) both; animation-delay: calc(var(--i, 0) * var(--stagger-step, 40ms) * 2); }
  .hl-milestones[data-reveal] .hl-milestone__flag { animation: hl-fade var(--duration-base, 220ms) var(--ease-standard, ease) both; animation-delay: calc(var(--i, 0) * var(--stagger-step, 40ms) * 2 + var(--duration-fast, 140ms)); }
  .hl-milestones[data-reveal] > * { animation: none; }
  /* lines draw once: give the path pathLength="1" */
  [data-reveal] path[pathLength="1"] { stroke-dasharray: 1; animation: hl-draw-line var(--duration-slower, 600ms) var(--ease-standard, ease) both; }
  /* chart bars grow together from the baseline; WaveBars from the midline, staggered */
  [data-reveal] :is(.c-bar, .hl-viz rect) { transform-box: fill-box; transform-origin: center bottom; animation: hl-grow-y var(--duration-slower, 600ms) var(--ease-expo, ease) both; }
  .hl-wave[data-reveal] > i { animation-delay: calc(min(var(--i, 0), 60) * var(--stagger-dense, 12ms)); }
  .hl-dots-grid[data-reveal] > i { animation-delay: calc(min(var(--i, 0), 60) * var(--stagger-dense, 12ms)); }
}
@keyframes hl-rise-sm { from { transform: translateY(var(--travel-sm, 4px)); opacity: 0; } }
@keyframes hl-rise-md { from { transform: translateY(var(--travel-md, 8px)); opacity: 0; } }
@keyframes hl-grow-x { from { transform: scaleX(0); } }
@keyframes hl-fade { from { opacity: 0; } }
@keyframes hl-draw-line { from { stroke-dashoffset: 1; } }


/* ═════════ v3.1 — the standard set in the signature language ═════════ */
/* Shell: everything floats on page-bg; sidebar has no divider; topbar and page header are quiet tiles. */
.hl-shell { background: var(--page-bg); }
.hl-shell__main { gap: var(--gap-bento, 12px); padding: var(--gap-bento, 12px); padding-inline-start: 0; }
.hl-shell[data-sidebar="end"] > .hl-shell__main { padding-inline: var(--gap-bento, 12px) 0; }
.hl-shell__content { padding: 0; gap: var(--gap-bento, 12px); }
.hl-topbar, .hl-topnav { border: 0; border-radius: var(--radius-tile); padding-inline: var(--pad-tile, 20px); }
.hl-topbar .hl-input--soft, .hl-topbar .hl-context, .hl-topnav .hl-context { background: var(--bg-raised); }
.hl-topbar .hl-btn--soft, .hl-topnav .hl-btn--soft { --_bg: var(--bg-raised); }
.hl-page-header { align-items: center; padding: var(--space-6) var(--space-8); border: 0; border-radius: var(--radius-tile); background: var(--tile-quiet-bg); }
.hl-page-header--plain { padding: var(--space-2) var(--space-2) 0; background: none; border-radius: 0; }
.hl-sidebar { padding-block: var(--space-6); }
.hl-sidebar__footer { padding: var(--space-2) var(--space-3); border-radius: var(--radius-card); background: var(--tile-bg); }
.hl-nav-sub .hl-nav-item[aria-current="page"] { background: var(--tile-bg); }
@media (max-width: 1023px) { .hl-shell__main { padding-inline-start: var(--gap-bento, 12px); } }
/* Surfaces */
.hl-card--tile, .hl-table-card { border: 0; border-radius: var(--radius-tile); background: var(--tile-bg); }
.hl-table-card { display: grid; gap: var(--space-4); padding: var(--pad-tile, 20px); min-inline-size: 0; }
.hl-table tbody td:first-child { border-start-start-radius: var(--radius-item); border-end-start-radius: var(--radius-item); } .hl-table tbody td:last-child { border-start-end-radius: var(--radius-item); border-end-end-radius: var(--radius-item); }
.hl-table tbody tr:hover > td, .hl-table tbody tr[aria-selected="true"] > td, .hl-table tbody tr:hover + tr > td, .hl-table tbody tr[aria-selected="true"] + tr > td { border-block-start-color: transparent; }
.hl-drawer { inset-block: var(--gap-bento, 12px); inset-inline-end: var(--gap-bento, 12px); border-radius: var(--radius-overlay); }
.hl-drawer[data-side="start"] { inset-inline: var(--gap-bento, 12px) auto; border-radius: var(--radius-overlay); }
.hl-scrubber, .hl-scrubber__range { border-radius: var(--radius-full); }
/* Discs and rings on the standard controls */
.hl-alert { align-items: center; }
.hl-alert > .hl-icon { box-sizing: content-box; padding: var(--space-2); margin: 0; border-radius: var(--radius-full); background: var(--bg-raised); align-self: flex-start; }
.hl-empty__icon { inline-size: 72px; block-size: 72px; background: transparent; border: var(--border-hairline, 1px) solid var(--ring-border); box-shadow: inset 0 0 0 8px var(--bg-surface), inset 0 0 0 36px var(--disc-bg); }
.hl-pager__item:first-child, .hl-pager__item:last-child { border-color: var(--ring-border); }
.hl-pager__item:first-child:hover, .hl-pager__item:last-child:hover { border-color: var(--text-primary); background: none; }
.hl-btn--secondary.hl-btn--icon { --_bd: var(--ring-border); --_bg: transparent; }
.hl-file__icon, .hl-confirm__icon, .hl-timeline__dot, .hl-step__dot { border-radius: var(--radius-full); }
.hl-file__icon { border-radius: var(--radius-full); }
.hl-stat__value { font-variant-numeric: tabular-nums; }
.hl-toolbar__count { background: var(--disc-bg); }
.hl-menu__item { block-size: 38px; }
.hl-tabs--pill { display: inline-flex; padding: 4px; border-radius: var(--radius-control); background: var(--bg-sunken); }
.hl-tabs--pill .hl-tab { block-size: var(--control-sm, 32px); padding-inline: var(--space-4); }
.hl-seg:not(.hl-seg--plain) .hl-seg__item { block-size: 28px; }
.hl-context { white-space: nowrap; flex: none; }
/* Inside the shell, block-level content without its own surface becomes a tile. */
.hl-shell__content > :is(.hl-chart, .hl-tabs, .hl-empty, .hl-accordion, .hl-kanban) { padding: var(--pad-tile, 20px) var(--space-6); border: 0; border-radius: var(--radius-tile); background: var(--tile-bg); }
.hl-shell__content > .hl-tabs { padding-block: 0; }
.hl-shell__content > .hl-tabs + .hl-table-card, .hl-shell__content > .hl-tabs:has(+ .hl-table-card) { }
.hl-shell__content > .hl-chart .c-dot { stroke: var(--tile-bg); }
.hl-shell__content > :is(.demo-foot, .hl-pager) { padding-inline: var(--space-2); }
```

---

# Part 8 — CHANGELOG.md

# Changelog

## v3.2 — consistency and implementation-readiness pass

No visual changes beyond fixing contradictions: colours, type, spacing and the signature look are as in v3.1.

### 1. Target stack (IMPLEMENTATION.md, index.d.ts)

- **React 19 + TypeScript strict + Vite**, no framework. Removed the App Router layout path, `next/font` and the server-component remark. Fonts load from `@fontsource-variable/urbanist` and `@fontsource-variable/vazirmatn` (preferred) or the Google Fonts CSS link the previews use.
- **DiakoProvider** now sets `lang`, `dir`, `data-theme` and `data-panel` on `<html>` from props, independent of any router, and wraps Base UI's `DirectionProvider`. `DiakoProviderProps` gained `panel`. A flash-free-first-paint note was added.
- **Refs:** no `forwardRef`; `ref` is a prop. Every `RefObject` is `React.RefObject<HTMLElement | null>` (Coachmark `target`, Tour steps, all motion hooks).
- **TypeScript and JavaScript builds:** IMPLEMENTATION.md requires erasable syntax only (`erasableSyntaxOnly`, `verbatimModuleSyntax`, `isolatedModules`), no enums or namespaces. `index.d.ts` uses string-literal unions throughout and was type-checked with `tsc --strict` against React 19's types (one real error fixed: `CardProps.title` clashed with the native HTML `title` attribute).

### 2. Base UI instead of Radix

- IMPLEMENTATION.md has a full **Base UI mapping** (36 Diako components → Base UI parts) and a table of Base UI's state attributes.
- **`asChild` replaced by Base UI's `render` prop** on Button, Link, Tile, CtaButton and RailButton, with a shared `RenderProp` type and a `useRender` + `mergeProps` example in the component pattern.
- **Open/close motion rewritten for Base UI**: MOTION.md and `components.css` now key popup enter/exit on `data-starting-style` / `data-ending-style` (transitions, interruptible), use `data-open` / `data-closed` for settled states, and `--transform-origin` for menus. No `data-state` remains. Reference CSS was added for menus, popovers, the calendar, notifications, tooltips (with `data-side`), modals, the palette, drawers (direction-aware), sheets, toasts and the scrim.
- Diako's own `data-state` hooks (Stepper step, file row) were renamed to **`data-status`** so they cannot be confused with a library attribute.
- **Dependencies re-checked:**
  - `vaul` → removed. Its repository now carries an unmaintained notice; Base UI ships **Drawer** (swipe to dismiss, `snapPoints`), which now backs Drawer, BottomSheet and the mobile Sidebar.
  - `date-fns-jalali` → removed. `react-day-picker` v9 ships the Persian calendar as `react-day-picker/persian`. Pin v9: v10 moves it to `@daypicker/persian`.
  - `input-otp` → removed; Base UI **OTPField**.
  - `cmdk` → removed; CommandPalette = Base UI Dialog + Autocomplete.
  - Kept: `@dnd-kit` (no drag and drop in Base UI), `@tanstack/react-table` (no table). Charts: hand-written SVG plus `d3-scale` / `d3-shape` for the three axis charts.

### 3. Shape: role tokens win

- Every component README's Tokens line, `components.css` and DESIGN.md now use role tokens. Card → `radius-card`; Modal, ConfirmDialog, Drawer → `radius-overlay`; DropdownMenu, Alert, Popover, HoverCard, Coachmark, NotificationPanel, chart tooltip → `radius-popover`; Tooltip → `radius-tooltip`; Checkbox, Kbd, inline code, Link focus → `radius-check`; Skeleton block → `radius-card`; Sidebar footer → `radius-card`. The stylesheet no longer uses any base radius (`radius-xs…xl`).
- **Toast is a pill** everywhere: `radius-full` in the base rule (the v3.1 override was removed), removed from `radius-card`'s usage note, added to `radius-full`'s.
- The DESIGN.md "Shape, borders, elevation" section is now a role-token table (which role, its default, which components use it) plus elevation roles (`shadow-card`, `shadow-card-hover`, `shadow-popover`, `shadow-overlay`, `shadow-thumb`, `shadow-brand`). It no longer contradicts the signature-shape paragraph, which was folded into it.
- Every role token's usage note in `tokens.json` was rewritten to list exactly the components that use it.

### 4. Motion (MOTION.md is the rule)

- **Progress** and **RankList** bars now use `scaleX(value / 100)` with a direction-aware `transform-origin`; `--_v` is unitless (0–100). The Stepper connector fills the same way (`scaleX`, `scaleY` when vertical).
- **Sidebar collapse** keeps its `inline-size` transition as a **documented exception**. MOTION.md rule 1 now lists exactly three layout animations, each once, on a user action: Accordion/Collapsible height (Base UI's `--accordion-panel-height`), Alert/Banner dismissal, Sidebar collapse.
- **Alert and Banner dismissal:** fade out first (`duration-fast`), then a `.hl-collapse` wrapper closes with `grid-template-rows: 1fr → 0fr` (`duration-base`), then removal. Reference CSS added.
- **Loops:** rule 8 now reads "a loop is allowed only while a loading or live state is active" and lists every allowed loop (Spinner, typing dots, Skeleton, indeterminate ProgressRing, StatusDot `--pulse` with `data-live="true"`). StatusDot's pulse now needs `data-live`. Removed: the CSS-drawn blinking caret in HeroBand (native caret, `caret-color`) and the PromoTile pattern drift.
- **Tabs indicator** is `duration-slow` + `ease-expo` everywhere (README, MOTION.md), via Base UI `Tabs.Indicator`.
- **Press feedback** is `scale-press` over `duration-micro` everywhere; the `duration-instant` token was removed.
- **Hover never resizes**, with two documented exceptions (ScaleRating disc and Slider thumb, both now `scale-hover`). The Slider thumb's raw `1.1` became `scale-hover`; WaveBars no longer scale on hover (colour only).
- **Raw motion values tokenised:** Toast rises `travel-md` (was 12px), EmptyState `travel-md`, Tooltip and HoverCard `travel-sm`, Card lift and AvatarGroup lift `travel-xs` (were 2px and 3px), StatTile cross-fade `duration-fast` / `duration-base` (were 120/220ms). New token `stagger-dense` (12ms, cap 60) for DotMatrix and WaveBars; bar charts no longer stagger (all bars grow together).
- MOTION.md's catalogue now says honestly which rows have a reference rule in `components.css`; missing references were added (FormField error rise, EmptyState rise, RankList bars, MilestoneTrack stems and flags, line draw-in via `pathLength="1"`, chart bar growth).

### 5. Other contradictions

- **Sidebar → Drawer below `bp-lg`** everywhere. `bp-sm` now means "one column, BottomNav for top-level destinations, full-width Drawer and Modal"; AppShell, TopNav, BottomNav and DESIGN.md say the same.
- **Card default is `outline`.** "Flat is the default on bg-surface" was removed; flat is now described as the variant for cards nested inside a Tile, and dashboards use Tile.
- **AppShell, Topbar, Sidebar, PageHeader READMEs** now list `page-bg`, `tile-quiet-bg`, `radius-tile`, `topbar-bg`, `topbar-border` (transparent by default), `sidebar-border` (transparent by default) instead of `bg-surface` / `border-subtle`. The DESIGN.md "grounds" paragraph matches the floating shell.
- DESIGN.md had two page recipes; it now says the home dashboard uses HeroBand → BentoGrid and other pages use PageHeader → Tiles.
- The 12-column shell content cap (`content-max`) was being switched off by v3.1's shell layer; the cap is restored to match DESIGN.md.
- StatCard, Card and ChartCard previews used tone classes for deltas; they now use `hl-badge--up` / `--down` (`delta-*` tokens), as their READMEs say.

### 6. Token build

- **`shadow-focus` is composed** from `focus-ring`, the new colour token `focus-gap`, `focus-width` and `focus-offset`, and re-declared under `:root, [data-theme], [data-panel]`, so a panel theme that re-points `focus-ring` changes every focus ring. It is no longer a stored hex value in `tokens.json`.
- **No self-referencing theme variables.** Radius, easing, font families, breakpoints and type styles are literal values in `@theme` (Tailwind emits them as `:root` variables with the same names). The build asserts that no line is `--x: var(--x)`.
- **Shadows are `@utility` rules** reading their variables. Compiling with Tailwind v4.1 showed that `--shadow-*` theme values are inlined into utilities, which froze light-theme shadows in dark mode and corrupted the composed focus ring.
- **Utility naming map** (`naming-map.md`, rules in IMPLEMENTATION.md): utilities read `bg-surface`, `text-primary`, `border-subtle`, `bg-field`, `border-field-line`, `text-on-selected`, `text-brand-ink`… CSS variable names are unchanged. The build asserts uniqueness. The component-pattern example uses the new names.
- **`tokens.vars.css`**: plain variables, the composed focus ring, type classes and the Persian font rule, with no Tailwind import.
- The generated `tokens.css` was compiled with `@tailwindcss/cli` 4.1 and every utility named in the guides was checked in the output.

### 7. Contracts and references

- Added full prop interfaces: `RailButtonProps`, `SplitButtonProps`, `StepProps`, `TreeItemProps`, `CalendarProps`, `FormActionsProps`, `TimelineItemProps`, `AccordionItemProps`, `CodeProps`, `KanbanColumnProps`, `NotificationItemProps`, `TourProps`, plus `useToast()` with a `ToastApi` (`show`, `update`, `close`, `promise`) and `ToastRegionProps`. A build check now fails if any name in a README's React API line has no contract.
- `useSharedThumb` → `useSharedIndicator` everywhere.
- File references now name the handoff files: `components.css`, `index.d.ts`, `IMPLEMENTATION.md`, `MOTION.md`, `DESIGN.md`, all at the package root. DESIGN.md notes the two different paths inside the design-system page.
- Every `components/<Name>/preview.html` in the package links `../../tokens.vars.css` and `../../components.css`, so each opens standalone.

### 8. Overlapping components

DESIGN.md has a "Which one?" table: Card vs Tile, StatCard vs StatTile, Grid vs BentoGrid, IconButton vs RingButton, SegmentedControl vs SlideToggle, Gauge vs OrbitGauge vs ProgressRing, pill Tabs vs TopNav.

### 9. Self-audit

Found and fixed beyond the review list:

- `CardProps` failed `tsc --strict` (`title` type clash).
- `StepperProps` still used `state` after the attribute rename; now `status`.
- Build order in IMPLEMENTATION.md listed step 2b after step 6b; renumbered 1–9 with Signature as step 3.
- DESIGN.md told components to use semantic tokens, while the tier rule says role and component tokens; now consistent.
- Typography named `body-sm` for table headers though a `table-header` style exists.
- Base UI's toast pause-on-hover was asserted without evidence; it is now a stated requirement to verify.
- Automated checks now run on every build: every `var(--…)` in `components.css` exists in `tokens.json`; every token named in any README or guide exists; every README API name has a contract; no utility name clashes; no theme self-reference.
