import type { ComponentDoc } from "../../types.ts";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Placement from "./examples/placement.tsx";
import placementCode from "./examples/placement.tsx?raw";
import Info from "./examples/info.tsx";
import infoCode from "./examples/info.tsx?raw";
import QuickEdit from "./examples/quick-edit.tsx";
import quickEditCode from "./examples/quick-edit.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Quick edit",
      description:
        "A small form with actions at inline-end. PopoverClose wraps the Cancel button; open and onOpenChange let Save close it.",
      Component: QuickEdit,
      code: quickEditCode,
    },
    {
      title: "Help text and sides",
      description:
        "Start and end are logical sides, so they follow the reading direction. The popover grows from its trigger and flips to stay on screen.",
      Component: Info,
      code: infoCode,
    },
    {
      title: "Placement",
      description: "Four sides and three alignments, logical in RTL.",
      Component: Placement,
      code: placementCode,
    },
    {
      title: "Controlled",
      description: "open and onOpenChange: here the popover closes itself once the filter is applied.",
      Component: Controlled,
      code: controlledCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space", action: "Opens the popover from the trigger; focus moves inside." },
    { keys: "Tab", action: "Moves through the fields and buttons inside." },
    { keys: "Escape", action: "Closes it and returns focus to the trigger." },
  ],
  responsive: [
    "Width is popover-width (320px), never wider than the screen minus 32px.",
    "It flips and shifts to stay inside the viewport.",
  ],
};

export default doc;
