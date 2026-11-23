import type { ComponentDoc } from "../../types.ts";
import GroupsAndChecks from "./examples/groups-and-checks.tsx";
import groupsAndChecksCode from "./examples/groups-and-checks.tsx?raw";
import RowActions from "./examples/row-actions.tsx";
import rowActionsCode from "./examples/row-actions.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Row actions",
      description:
        "Icons, shortcuts, and the destructive item last after a separator. Aligned to the trigger's inline-end; the highlighted item's icon nudges forward.",
      Component: RowActions,
      code: rowActionsCode,
    },
    {
      title: "Labels and checkable items",
      description:
        "A label starts a group. Items with `checked` become checkboxes and keep the menu open while toggled.",
      Component: GroupsAndChecks,
      code: groupsAndChecksCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space / ↓", action: "Opens the menu from the trigger." },
    { keys: "↑ / ↓", action: "Moves between items; disabled ones are skipped." },
    { keys: "Letters", action: "Jumps to the item that starts with them." },
    { keys: "Escape", action: "Closes the menu and returns focus to the trigger." },
  ],
  responsive: [
    "The menu flips and shifts to stay inside the viewport, and scrolls when taller than the space available.",
  ],
};

export default doc;
