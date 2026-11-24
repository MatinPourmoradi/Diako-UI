import type { ComponentDoc } from "../../types.ts";
import Person from "./examples/person.tsx";
import personCode from "./examples/person.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Person",
      description:
        "Opens after 500ms of hover or on focus and stays 200ms after the pointer leaves, so it can be reached. The email stays LTR in RTL.",
      Component: Person,
      code: personCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Focusing the link opens the card." },
    { keys: "Escape", action: "Closes it." },
  ],
  responsive: [
    "Touch screens have no hover: tapping the link just follows it, so the card must only repeat what that page shows.",
    "It flips between top and bottom to stay inside the viewport.",
  ],
};

export default doc;
