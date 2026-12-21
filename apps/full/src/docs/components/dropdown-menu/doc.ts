import type { ComponentDoc } from "../../types.ts";
import DisabledDanger from "./examples/disabled-danger.tsx";
import disabledDangerCode from "./examples/disabled-danger.tsx?raw";
import SingleChoice from "./examples/single-choice.tsx";
import singleChoiceCode from "./examples/single-choice.tsx?raw";
import Descriptions from "./examples/descriptions.tsx";
import descriptionsCode from "./examples/descriptions.tsx?raw";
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
    {
      title: "Icons and descriptions",
      description: "A second line explains what an item does.",
      Component: Descriptions,
      code: descriptionsCode,
    },
    {
      title: "Single selection",
      description: "Checkable items with one checked at a time: a sort order. The trigger shows the choice.",
      Component: SingleChoice,
      code: singleChoiceCode,
    },
    {
      title: "Disabled and danger items",
      description: "Destructive last, after a separator. A disabled item is skipped by the arrows.",
      Component: DisabledDanger,
      code: disabledDangerCode,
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
