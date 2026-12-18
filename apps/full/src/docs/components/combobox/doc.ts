import type { ComponentDoc } from "../../types.ts";
import AsyncAndCreate from "./examples/async-and-create.tsx";
import asyncAndCreateCode from "./examples/async-and-create.tsx?raw";
import People from "./examples/people.tsx";
import peopleCode from "./examples/people.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Rows with avatar and description",
      description: "Base UI Combobox. Filtering is local unless onSearch is passed.",
      Component: People,
      code: peopleCode,
    },
    {
      title: "Async and creatable",
      description:
        "With onSearch the list shows the options as given; a Spinner replaces the clear button while loading. creatable adds a Create row when nothing matches exactly.",
      Component: AsyncAndCreate,
      code: asyncAndCreateCode,
    },
  ],
  keyboard: [
    { keys: "↓ / ↑", action: "Opens the list and moves the highlight." },
    { keys: "Enter", action: "Picks the highlighted option." },
    { keys: "Escape", action: "Closes the list; a second Escape clears the text." },
  ],
  responsive: [
    "Fills its container; the list is at least as wide as the field and scrolls within the space available.",
    "Rows with a description grow to fit two lines.",
  ],
};

export default doc;
