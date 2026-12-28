---
"diakokit": minor
"create-diakokit": minor
---

Persian panels are Persian throughout. With `locale="fa"` every built-in text (buttons, empty states, table and chart labels, what screen readers hear) is now Persian; label props still win, so panels that already passed their own texts do not change. File sizes are written in Persian units. Fixed: `OTPInput` ignored the digits of a Persian keyboard, `Combobox`, `TagInput` and `CommandPalette` did not find ی and ک typed as ي and ك, Jalali dates came out back to front in some formats ("۱۴۰۵ دی"), large Persian figures were spaced too far apart, a Latin file name stood away from its row, and `Heatmap` cut off long row labels. New panels from `create-diakokit` have their own pages in both languages.
