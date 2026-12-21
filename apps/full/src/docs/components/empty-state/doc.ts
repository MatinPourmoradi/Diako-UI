import type { ComponentDoc } from "../../types.ts";
import InCard from "./examples/in-card.tsx";
import inCardCode from "./examples/in-card.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "First use and no results",
      description:
        "The icon sits in a double ring; the message says what will appear and how. It rises in gently.",
      Component: States,
      code: statesCode,
    },
    {
      title: "Inside a card or table",
      description: "An empty state fills the space its content would take, with one clear next step.",
      Component: InCard,
      code: inCardCode,
    },
  ],
  responsive: ["Centred at every width; the text keeps to 44 characters a line."],
};

export default doc;
