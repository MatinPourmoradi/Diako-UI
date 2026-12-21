---
"diakokit": minor
---

A full review of the library.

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
