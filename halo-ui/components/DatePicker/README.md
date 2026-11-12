# DatePicker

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
