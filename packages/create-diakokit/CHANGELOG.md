# create-diakokit

## 0.7.1

No changes in this release.

## 0.7.0

No changes in this release.

## 0.6.0

### Minor Changes

- f3096c9: Persian panels are Persian throughout. With `locale="fa"` every built-in text (buttons, empty states, table and chart labels, what screen readers hear) is now Persian; label props still win, so panels that already passed their own texts do not change. File sizes are written in Persian units. Fixed: `OTPInput` ignored the digits of a Persian keyboard, `Combobox`, `TagInput` and `CommandPalette` did not find ی and ک typed as ي and ك, Jalali dates came out back to front in some formats ("۱۴۰۵ دی"), large Persian figures were spaced too far apart, a Latin file name stood away from its row, `Heatmap` cut off long row labels, `InlineEdit` with `type="number"` did not show or take Persian digits, and labels that mix digits and words came out in the wrong order in `Heatmap`, `ChartCard` and chart tooltips. New panels from `create-diakokit` have their own pages in both languages.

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
