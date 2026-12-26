# create-diakokit

## 0.5.2

No changes in this release.

## 0.5.1

### Patch Changes

- f5a3a21: Works with pnpm, yarn and bun as well as npm: `create-diakokit` notices which one started it and prints the next steps for it, and the docs and the MCP server's setup guide give the commands for all four. Fixes `yarn create diakokit`, which failed with Yarn 2 and newer.

## 0.5.0

No changes in this release.

## 0.4.1

### Patch Changes

- 66afbec: The homepage link in the package details points at the docs site's correct address.

## 0.4.0

No changes in this release.

## 0.3.0

### Minor Changes

- 738b524: Renamed from halokit to **diakokit** (Diako UI). Install `diakokit` instead of `halokit` and change the imports (`from "halokit"` → `from "diakokit"`, `@import "halokit/globals.css"` → `@import "diakokit/globals.css"`). `HaloProvider` is now `DiakoProvider` (and `HaloProviderProps` → `DiakoProviderProps`). Saved preferences move from `halo-*` to `diako-*` localStorage keys, so a theme or language choice is asked again once. New panels: `npm create diakokit@latest`.

## 0.2.1

No changes in this release.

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
