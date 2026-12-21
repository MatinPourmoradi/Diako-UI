import type { ComponentDoc } from "../../types.ts";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Folders from "./examples/folders.tsx";
import foldersCode from "./examples/folders.tsx?raw";
import Permissions from "./examples/permissions.tsx";
import permissionsCode from "./examples/permissions.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Folders",
      description:
        "Icons and counts per row. Click the chevron to open a branch and the row to select it. The indent guide sits at inline-start; the chevron mirrors in RTL.",
      Component: Folders,
      code: foldersCode,
    },
    {
      title: "Permissions with checkboxes",
      description:
        'checkable adds a checkbox per row. Checking a branch checks everything under it; a partly checked branch shows a dash (aria-checked="mixed").',
      Component: Permissions,
      code: permissionsCode,
    },
    {
      title: "Expand all and selection",
      description: "expandedIds and selectedId from your state; the buttons open and close every branch.",
      Component: Controlled,
      code: controlledCode,
    },
  ],
  keyboard: [
    { keys: "↑ / ↓", action: "Previous or next visible row." },
    { keys: "→", action: "Opens a closed branch, or moves to its first child (← in RTL)." },
    { keys: "←", action: "Closes an open branch, or moves to the parent (→ in RTL)." },
    { keys: "Home / End", action: "First or last visible row." },
    { keys: "Enter", action: "Selects the row." },
    { keys: "Space", action: "Toggles the checkbox (checkable), otherwise selects." },
  ],
  responsive: ["Labels truncate; keep the tree to four levels so the indent fits on phones."],
};

export default doc;
