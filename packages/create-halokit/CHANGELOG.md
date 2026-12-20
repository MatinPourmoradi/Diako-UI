# create-halokit

## 0.2.1

No changes in this release.

## 0.2.0

### Minor Changes

- Every component of the Halo UI spec is now in halokit: 72 new exports, nothing removed or renamed.

  - **Forms:** Slider, Rating, OTPInput, Combobox, TagInput, InputGroup, Calendar, DatePicker, DateRangePicker (Gregorian and Jalali), FileUpload with FileItem, FileThumb and FilePreview, ChoiceCard, FormSection, FormActions, InlineEdit, SwatchPicker.
  - **Overlays:** Popover, HoverCard, BottomSheet, Coachmark and Tour, NotificationPanel.
  - **Data display:** Table parts, DataTable (sorting, selection, pagination) and TableToolbar, List, DescriptionList, CodeBlock and Code, CopyButton, UserCell, RankList, Accordion, Timeline, Comment, ProfileHeader, PricingCard, KanbanBoard (pointer, touch and keyboard drag).
  - **Navigation:** SideTabs, Stepper, FilterBar, TreeView, CommandPalette and CommandPaletteTrigger.
  - **Charts:** Sparkline, ProgressRing, Gauge, BarChart, LineChart, DonutChart, Heatmap, ChartCard. Each chart has a table view, and the series colours were checked for colour-blind readers in light and dark themes.
  - **Pages:** ErrorState and OnboardingChecklist.
  - **Select and NumberInput** now work inside InputGroup (shared corners and descriptions).
  - **create-halokit:** new panels install halokit 0.2.
