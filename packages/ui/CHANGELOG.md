# diakokit

## 0.3.0

### Minor Changes

- 807d897: AppShell: only the content column scrolls; a DataTable stacked on mobile no longer adds a second page scrollbar. Topbar: a scrim behind the sticky bar fades content scrolling under it (`scrim`, default true). GridItem: `mobileSpan` (6 | 12) for two columns on phones. StatCard and Figure: a changed value counts from the number on screen, slower and evenly. AppShell: the topbar shares the content's max width, so their edges line up when the sidebar is collapsed. Grid: items in a row are equally tall and a lone child fills its item, so cards never leave gaps; Card pins its footer to the bottom. Anchor: follows the nearest scrolling ancestor by default, so it works inside AppShell. Reveal animations (BentoGrid, charts): an element taller than the screen now reveals once it fills part of the viewport (on phones a bento grid stayed hidden). WaveBars: numbers other than 0–1 shares are scaled to the largest. RailButton: works on its own as a plain button (it threw outside a FloatingRail). Components fill the space they are given: LineChart, BarChart and ChartCard take `height` as a minimum and grow with their card; DonutChart puts its legend beside the ring when there is room, else below, and grows the ring; Gauge, RankList, List, DescriptionList and RingStack stretch to fill; ProgressRing gains `size="fill"`; MilestoneTrack stretches its stems and reads positions above 1 as percentages (they all landed at the right edge); WaveBars and DotMatrix grow; DashPager sits at the bottom of its tile; Calendar fills the width it is given (days stretch or shrink) and keeps its natural size in a popover. Anchor: a page too short to scroll no longer marks the last section as current.
- 0381a0c: Renamed from halokit to **diakokit** (Diako UI). Install `diakokit` instead of `halokit` and change the imports (`from "halokit"` → `from "diakokit"`, `@import "halokit/globals.css"` → `@import "diakokit/globals.css"`). `HaloProvider` is now `DiakoProvider` (and `HaloProviderProps` → `DiakoProviderProps`). Saved preferences move from `halo-*` to `diako-*` localStorage keys, so a theme or language choice is asked again once. New panels: `npm create diakokit@latest`.

## 0.2.1

### Patch Changes

- 1c51015: Modal: initial focus goes to the first field or button in the body (then the footer), not the Close button. Tooltip: `delay` is now counted from when the pointer arrives, so a moving pointer no longer postpones it.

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
