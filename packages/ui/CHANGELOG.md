# diakokit

## 0.7.1

### Patch Changes

- aa3bb02: Found on a real phone:

  - `DatePicker` and `DateRangePicker`: the calendar is always whole on the screen. With no room above or below its field, it now slides over the field, and scrolls on a phone held sideways. Its top used to be cut off.
  - `DateRangePicker` shows two months only where they fit side by side: from 672px, or 896px with presets. On a phone held sideways the second month used to fall below the first.
  - Safari on an iPhone or iPad no longer zooms the page when a field is tapped: text in fields is 16px there. Other devices are unchanged.

## 0.7.0

### Minor Changes

- fbfa76d: Data components, found by behaviour tests in Chrome and Safari's engine:

  - `TreeView`: `onCheckedChange` lists a branch only while everything under it is checked. Unchecking one leaf used to leave its branch in the list. Checking a branch no longer changes disabled rows in it.
  - `KanbanBoard`: leaving a lifted card with Tab puts it back, instead of leaving it lifted.
  - `FilterBar`: after removing a filter by keyboard, focus moves to the next button instead of getting lost.
  - Muted text in rows of `TreeView`, tables, `List` and an archive in `FilePreview` is readable under the pointer.

### Patch Changes

- 83fe5f5: Overlays, found by behaviour tests in Chrome and Safari's engine:

  - `Tooltip` no longer opens over a control that was already pressed.
  - `Tooltip`'s shortcut is readable on every coloured tone.
  - The highlighted row of `DropdownMenu`, `Select`, `Combobox`, `CommandPalette` and `NotificationPanel` shows its description, hint, time and shortcut in a darker, readable colour.

- 804fd9e: Forms and dates, found by behaviour tests in Chrome and Safari's engine:

  - `Combobox` and `TagInput` with options keep what is chosen when Escape is pressed. It used to clear every choice, and kept a surrounding `Modal` from closing.
  - `TagInput`: Backspace in a full field no longer leaves the page in some browsers.
  - `Calendar`: opening the list of months keeps keyboard focus, on the current month.
  - `DatePicker` and `DateRangePicker`: the calendar that opens has a name, and a required `DateRangePicker` says so in an allowed way.
  - `OTPInput` in a `FormField` with an error gets the red edge, and its cells are announced as required.
  - `Slider`: the two ends of a range are named in the panel's language.
  - The placeholder of a `soft` field is readable under the pointer.

- b697933: A magnetic `Button` or `CtaButton` (and `useMagnetic`) follows the pointer on every hover. It did so only on the first one.

## 0.6.0

### Minor Changes

- 0616ee5: Accessibility: every docs example now passes axe-core. Text that was too pale is darker (labels on the brand `Tile`, the `PromoTile` description, a failed file's type in `FileItem`, "Mark all read" in `NotificationPanel` in the dark theme, `Calendar` days outside the month). `Kbd` and `DateDisc` give screen readers real text, `DateRangePicker` has the chosen dates in its name, and `Pagination` speaks the same digits it shows. `ToastRegion` has a new `aria-label` (default "Messages"; it was always "Notifications").
- f3096c9: Persian panels are Persian throughout. With `locale="fa"` every built-in text (buttons, empty states, table and chart labels, what screen readers hear) is now Persian; label props still win, so panels that already passed their own texts do not change. File sizes are written in Persian units. Fixed: `OTPInput` ignored the digits of a Persian keyboard, `Combobox`, `TagInput` and `CommandPalette` did not find ی and ک typed as ي and ك, Jalali dates came out back to front in some formats ("۱۴۰۵ دی"), large Persian figures were spaced too far apart, a Latin file name stood away from its row, `Heatmap` cut off long row labels, `InlineEdit` with `type="number"` did not show or take Persian digits, and labels that mix digits and words came out in the wrong order in `Heatmap`, `ChartCard` and chart tooltips. New panels from `create-diakokit` have their own pages in both languages.

## 0.5.2

### Patch Changes

- c469c38: Gauge, DonutChart and WaveBars keep their size in a parent that fits its content. Gauges beside each other no longer overlap, a small DonutChart no longer covers the text next to it, and WaveBars draws its bars where only its least height is given.

## 0.5.1

### Patch Changes

- f5a3a21: Works with pnpm, yarn and bun as well as npm: `create-diakokit` notices which one started it and prints the next steps for it, and the docs and the MCP server's setup guide give the commands for all four. Fixes `yarn create diakokit`, which failed with Yarn 2 and newer.

## 0.5.0

### Minor Changes

- 2b7e81c: OverlayContainer: a box that keeps the overlays opened inside it, such as modals, drawers, menus, popovers and toasts. Use it for live previews and embedded panels; the page around it stays scrollable and usable.

  Tile: the icon disc is visible again on the brand tone.

- f6aa78a: Concentric corners: a box inside a Tile, Card, dialog, popover, Kanban column or file row now gets the radius that fits the surface around it (outer radius = inner radius + padding), in every panel theme. New utilities `nests`, `nests-tile`, `nests-none` and `rounded-box` do the same for your own surfaces.

### Patch Changes

- 30039ec: SwatchPicker: the check on a dark swatch is white again in the light theme. FilePreview: the play badge on a video thumbnail has its dark disc and white icon.

  LineChart, BarChart and ChartCard: axis labels no longer run outside the chart in right-to-left pages.

  KanbanBoard: the dragged card follows the pointer inside a transformed container.

- e91811c: DiakoProvider: with `theme="system"`, a server-rendered page no longer flashes the light theme for visitors who prefer dark.

## 0.4.1

### Patch Changes

- 66afbec: The homepage link in the package details points at the docs site's correct address.

## 0.4.0

### Minor Changes

- d00be29: More options on many components, all optional (nothing existing changes):

  - Chip: `size`, `tone`, `variant` (outline, solid, soft, dot), `radius`, `avatar`, `endIcon`, `disabled`.
  - Button: `radius`, `magnetic`.
  - Input: `underline` variant, `clearable` / `onClear` / `clearLabel`, `radius`.
  - Checkbox: `size`, `tone`, `lineThrough`. Radio group: `size`, `tone`. Switch: `size`, `tone`, `thumbIcon`.
  - Select: `multiple` (`values`, `defaultValues`, `onValuesChange`), option `icon`, `description` and `group`, `leadingIcon`, `radius`.
  - Avatar: success, warning, danger and info tones, `radius`, `bordered`, `fallback`.
  - Tabs: `variant` (underline, pill, solid, bordered), `size`, `fullWidth`, `tone`, Tab `icon`.
  - Tooltip: `align`, `offset`, `arrow`, `tone`, `disabled`, controlled `open` / `onOpenChange`.
  - Modal: `placement`, `backdrop` (opaque, blur, transparent), `dismissable`, `hideClose`.
  - Drawer: `size` (sm, md, lg, full), `backdrop`, `dismissable`.
  - Accordion item: `subtitle`, `icon`. Dropdown menu item: `description`. Breadcrumb item: `icon`.
  - Alert: `variant` (soft, outline, solid), `icon` (or `false`).
  - Slider: more tones, `size`, `marks`, `startContent` / `endContent`.
  - Rating: `max`, `size`, `icon`, more tones.
  - Segmented control: option `icon` and `disabled`, `size`, `fullWidth`, `tone`, `disabled`.

- 0bc817e: A full review of the library.

  Fixed:

  - Forms: a FormField now names, describes and disables DatePicker, DateRangePicker and TagInput; the first OTPInput cell has a name.
  - DatePicker submits an ISO date under `name` (it sent the text shown); DateRangePicker's `name` works and submits both dates.
  - TagInput: a comma works on phone keyboards; chips keep the order they were picked in.
  - Toast: `update()` keeps the fields you leave out; a failed `promise()` shows the danger icon.
  - Date-only strings no longer show the day before in time zones behind UTC.
  - Charts: a stretched chart fills its box, repeated category names work, a lone point between gaps is drawn, and ChartCard resets its span when the range changes.
  - Motion: content at the very end of a page reveals; count-up shows its value when GSAP is missing; shared indicators follow resizes and direction changes.
  - CommandPalette opens with an empty search; shortcuts work on non-Latin keyboard layouts.
  - KanbanBoard: a press of the mouse cancels a keyboard lift. TreeView always has a tab stop on screen.
  - Table headers stay under a sticky Topbar; Slider marks no longer overlap what follows; menu items grow with their description.
  - PDF previews are always framed as PDF, never as a web page.
  - Anchor, Banner and Kbd render the same on the server and the client.

  New, all optional, for panels in other languages: `messages` (KanbanBoard), `labels` (FilePreview), `calendarLabels`
  (DatePicker, DateRangePicker), `previousYearLabel` / `nextYearLabel` (Calendar), `paginationLabels` (DataTable),
  `statusLabels` (Stepper), `stateLabels` (MilestoneTrack), `dismissLabel` (ToastRegion), `loadingLabel` (Combobox),
  `removeLabel` (FilterBar), `uploadingLabel` / `previewProps` (FileItem), `unreadLabel` (NotificationPanel),
  `scrubberThumbLabels` (ChartCard).

## 0.3.0

### Minor Changes

- 90f9ca1: AppShell: only the content column scrolls; a DataTable stacked on mobile no longer adds a second page scrollbar. Topbar: a scrim behind the sticky bar fades content scrolling under it (`scrim`, default true). GridItem: `mobileSpan` (6 | 12) for two columns on phones. StatCard and Figure: a changed value counts from the number on screen, slower and evenly. AppShell: the topbar shares the content's max width, so their edges line up when the sidebar is collapsed. Grid: items in a row are equally tall and a lone child fills its item, so cards never leave gaps; Card pins its footer to the bottom. Anchor: follows the nearest scrolling ancestor by default, so it works inside AppShell. Reveal animations (BentoGrid, charts): an element taller than the screen now reveals once it fills part of the viewport (on phones a bento grid stayed hidden). WaveBars: numbers other than 0–1 shares are scaled to the largest. RailButton: works on its own as a plain button (it threw outside a FloatingRail). Components fill the space they are given: LineChart, BarChart and ChartCard take `height` as a minimum and grow with their card; DonutChart puts its legend beside the ring when there is room, else below, and grows the ring; Gauge, RankList, List, DescriptionList and RingStack stretch to fill; ProgressRing gains `size="fill"`; MilestoneTrack stretches its stems and reads positions above 1 as percentages (they all landed at the right edge); WaveBars and DotMatrix grow; DashPager sits at the bottom of its tile; Calendar fills the width it is given (days stretch or shrink) and keeps its natural size in a popover. Anchor: a page too short to scroll no longer marks the last section as current.
- 738b524: Renamed from halokit to **diakokit** (Diako UI). Install `diakokit` instead of `halokit` and change the imports (`from "halokit"` → `from "diakokit"`, `@import "halokit/globals.css"` → `@import "diakokit/globals.css"`). `HaloProvider` is now `DiakoProvider` (and `HaloProviderProps` → `DiakoProviderProps`). Saved preferences move from `halo-*` to `diako-*` localStorage keys, so a theme or language choice is asked again once. New panels: `npm create diakokit@latest`.

## 0.2.1

### Patch Changes

- 9204a9a: Modal: initial focus goes to the first field or button in the body (then the footer), not the Close button. Tooltip: `delay` is now counted from when the pointer arrives, so a moving pointer no longer postpones it.

## 0.2.0

### Minor Changes

- Every component of the Diako UI spec is now in diakokit: 72 new exports, nothing removed or renamed.

  - **Forms:** Slider, Rating, OTPInput, Combobox, TagInput, InputGroup, Calendar, DatePicker, DateRangePicker (Gregorian and Jalali), FileUpload with FileItem, FileThumb and FilePreview, ChoiceCard, FormSection, FormActions, InlineEdit, SwatchPicker.
  - **Overlays:** Popover, HoverCard, BottomSheet, Coachmark and Tour, NotificationPanel.
  - **Data display:** Table parts, DataTable (sorting, selection, pagination) and TableToolbar, List, DescriptionList, CodeBlock and Code, CopyButton, UserCell, RankList, Accordion, Timeline, Comment, ProfileHeader, PricingCard, KanbanBoard (pointer, touch and keyboard drag).
  - **Navigation:** SideTabs, Stepper, FilterBar, TreeView, CommandPalette and CommandPaletteTrigger.
  - **Charts:** Sparkline, ProgressRing, Gauge, BarChart, LineChart, DonutChart, Heatmap, ChartCard. Each chart has a table view, and the series colours were checked for colour-blind readers in light and dark themes.
  - **Pages:** ErrorState and OnboardingChecklist.
  - **Select and NumberInput** now work inside InputGroup (shared corners and descriptions).
  - **create-diakokit:** new panels install diakokit 0.2.
