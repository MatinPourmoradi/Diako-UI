---
"diakokit": patch
---

Data components, found by behaviour tests in Chrome and Safari's engine:

- `TreeView`: `onCheckedChange` lists a branch only while everything under it is checked. Unchecking one leaf used to leave its branch in the list. Checking a branch no longer changes disabled rows in it.
- `KanbanBoard`: leaving a lifted card with Tab puts it back, instead of leaving it lifted.
- `FilterBar`: after removing a filter by keyboard, focus moves to the next button instead of getting lost.
- Muted text in rows of `TreeView`, tables, `List` and an archive in `FilePreview` is readable under the pointer.
