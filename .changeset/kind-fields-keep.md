---
"diakokit": patch
---

Forms and dates, found by behaviour tests in Chrome and Safari's engine:

- `Combobox` and `TagInput` with options keep what is chosen when Escape is pressed. It used to clear every choice, and kept a surrounding `Modal` from closing.
- `TagInput`: Backspace in a full field no longer leaves the page in some browsers.
- `Calendar`: opening the list of months keeps keyboard focus, on the current month.
- `DatePicker` and `DateRangePicker`: the calendar that opens has a name, and a required `DateRangePicker` says so in an allowed way.
- `OTPInput` in a `FormField` with an error gets the red edge, and its cells are announced as required.
- `Slider`: the two ends of a range are named in the panel's language.
- The placeholder of a `soft` field is readable under the pointer.
