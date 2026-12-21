import type { ComponentDoc } from "../../types.ts";
import Form from "./examples/form.tsx";
import formCode from "./examples/form.tsx?raw";
import Detents from "./examples/detents.tsx";
import detentsCode from "./examples/detents.tsx?raw";
import RowActions from "./examples/row-actions.tsx";
import rowActionsCode from "./examples/row-actions.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Action list",
      description:
        "BottomSheetItems at touch-min height, the destructive one last. Cancel is always there; swipe down also closes it.",
      Component: RowActions,
      code: rowActionsCode,
    },
    {
      title: "Half and full height",
      description:
        'detents={["half", "full"]} opens at half the screen; drag up for full height. Without detents it fits its content.',
      Component: Detents,
      code: detentsCode,
    },
    {
      title: "A short form",
      description: "On phones a sheet is easier to reach than a centred dialog.",
      Component: Form,
      code: formCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the sheet; focus stays inside while it is open." },
    { keys: "Escape", action: "Closes it and returns focus to the button that opened it." },
  ],
  responsive: [
    "For screens below sm. On desktop use DropdownMenu, Popover or Modal instead.",
    "Width caps at sheet-max (640px), centred; the bottom padding clears the home indicator.",
    "Swipe and drag need a touch screen or the browser's device mode to try.",
  ],
};

export default doc;
