# Changelog

## v3.3 — from the demo panel

- `GridItem` gains `mobileSpan` (6 | 12): a KPI row reads 2 × 2 on phones.
- `Topbar` gains `scrim` (default true): while sticky, content scrolling under the bar fades into the page colour (solid at the top edge, clear at the bar's bottom).
- MOTION.md: a figure whose value changes counts from the old value over `duration-slower` × 1.5 with `ease-standard`, so the digits read as ticking; the first-view count keeps `ease-expo`.
- Grid: items in a row share its height; a lone child fills the item. Card: the footer sits at the bottom.
- Anchor: default scroll container is the nearest scrolling ancestor (AppShell's content column), else the window.
- Reveal: an element counts as seen when 20% of it shows or it fills 20% of the viewport.
- WaveBars: values outside 0–1 are scaled to the largest.
- AppShell: the topbar shares the content column's max width, so their edges line up at any width.
- Fill the box: no component leaves empty space in a taller or wider card. Charts take `height` as a minimum and grow; DonutChart lays its legend beside the ring when the box is wide enough, else below; Gauge, ProgressRing (`size="fill"`), RingStack, WaveBars, DotMatrix, MilestoneTrack, RankList, List and DescriptionList stretch or spread; DashPager sits at the bottom of a tile; Calendar spans its box (day columns stretch or shrink, round days become pills when wide) and keeps seven 36px columns in a popover.
- MilestoneTrack: positions above 1 are read as 0–100.
- Anchor: when the page cannot scroll, the first section in view stays current (the last one was marked).

## v3.2.1 — two leftovers fixed

- PageHeader's summary said "closed by a hairline", but its Variants section and the `components.css` override (a quiet tile, no border) say otherwise. The summary now says "on a quiet tile". The tile is the default; `--plain` drops it.
- The Button sample in IMPLEMENTATION.md now defaults to `type="button"` and is inactive while loading (`aria-disabled`, clicks ignored, focus kept), as the library's Button is.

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
