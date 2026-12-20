# diakokit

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
