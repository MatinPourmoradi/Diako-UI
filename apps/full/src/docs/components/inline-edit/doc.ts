import type { ComponentDoc } from "../../types.ts";
import NumberEdit from "./examples/number.tsx";
import numberEditCode from "./examples/number.tsx?raw";
import Basic from "./examples/basic.tsx";
import basicCode from "./examples/basic.tsx?raw";
import Async from "./examples/async.tsx";
import asyncCode from "./examples/async.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Rename in place",
      description:
        "Click the text (or focus it and press Enter) to edit. It inherits the surrounding type style, so it works in a heading as well as a table cell.",
      Component: Basic,
      code: basicCode,
    },
    {
      title: "Saving and errors",
      description:
        "validate blocks a save with a message. When onSave returns a promise the save button shows a spinner; a rejection keeps the field open with its message.",
      Component: Async,
      code: asyncCode,
    },
    {
      title: "Numbers with validation",
      description: 'type="number" and validate: the message shows and Save waits until it passes.',
      Component: NumberEdit,
      code: numberEditCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space", action: "On the text: starts editing and selects the value." },
    { keys: "Enter", action: "In the field: saves." },
    { keys: "Escape", action: "Cancels and returns focus to the text." },
  ],
  responsive: [
    "The field grows with its text between 8rem and 24rem; long read-state text truncates with an ellipsis.",
  ],
};

export default doc;
