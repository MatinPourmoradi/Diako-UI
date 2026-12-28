---
"diakokit": minor
"create-diakokit": minor
---

Persian panels are Persian throughout. With `locale="fa"` every built-in text (buttons, empty states, table and chart labels, what screen readers hear) is now Persian; label props still win, so panels that already passed their own texts do not change. File sizes are written in Persian units. Fixed: `OTPInput` ignored the digits of a Persian keyboard, `Combobox`, `TagInput` and `CommandPalette` did not find ی and ک typed as ي and ك, Jalali dates came out back to front in some formats ("۱۴۰۵ دی"), large Persian figures were spaced too far apart, a Latin file name stood away from its row, `Heatmap` cut off long row labels, `InlineEdit` with `type="number"` did not show or take Persian digits, and labels that mix digits and words came out in the wrong order in `Heatmap`, `ChartCard` and chart tooltips. New panels from `create-diakokit` have their own pages in both languages.
