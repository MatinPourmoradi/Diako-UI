import type { ComponentDoc } from "../../types.ts";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Plans from "./examples/plans.tsx";
import plansCode from "./examples/plans.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Radio and checkbox cards",
      description:
        "The whole card is the label of a native input. ChoiceCardGroup is the fieldset with its legend; grid puts cards side by side from 640px.",
      Component: Plans,
      code: plansCode,
    },
    {
      title: "Controlled, with a total",
      description: "Checkbox cards add up: the total follows the picked add-ons. One card is disabled.",
      Component: Controlled,
      code: controlledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves into the radio group (one stop) or to each checkbox card." },
    { keys: "Arrow keys", action: "Choose between radio cards, as native radios do." },
    { keys: "Space", action: "Toggles a checkbox card." },
  ],
  responsive: [
    "Grid layouts collapse to one column under 640px; three columns appear from 1024px.",
    "The trailing value never wraps; long descriptions do.",
  ],
};

export default doc;
