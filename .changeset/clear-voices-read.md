---
"diakokit": minor
---

Accessibility: every docs example now passes axe-core. Text that was too pale is darker (labels on the brand `Tile`, the `PromoTile` description, a failed file's type in `FileItem`, "Mark all read" in `NotificationPanel` in the dark theme, `Calendar` days outside the month). `Kbd` and `DateDisc` give screen readers real text, `DateRangePicker` has the chosen dates in its name, and `Pagination` speaks the same digits it shows. `ToastRegion` has a new `aria-label` (default "Messages"; it was always "Notifications").
