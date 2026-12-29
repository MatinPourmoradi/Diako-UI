---
"diakokit": patch
---

Found on a real phone:

- `DatePicker` and `DateRangePicker`: the calendar is always whole on the screen. With no room above or below its field, it now slides over the field, and scrolls on a phone held sideways. Its top used to be cut off.
- `DateRangePicker` shows two months only where they fit side by side: from 672px, or 896px with presets. On a phone held sideways the second month used to fall below the first.
- Safari on an iPhone or iPad no longer zooms the page when a field is tapped: text in fields is 16px there. Other devices are unchanged.
