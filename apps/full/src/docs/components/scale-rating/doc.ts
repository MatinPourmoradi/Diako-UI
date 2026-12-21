import type { ComponentDoc } from "../../types.ts";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Survey from "./examples/survey.tsx";
import surveyCode from "./examples/survey.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A quick survey",
      description:
        "Hover a disc (it scales, a documented exception), pick one, then send. Each disc is read by its word.",
      Component: Survey,
      code: surveyCode,
    },
    {
      title: "Reading the answer",
      description: "Pick a point: the chosen word shows below.",
      Component: Controlled,
      code: controlledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the scale; it is one tab stop." },
    { keys: "← / →", action: "Moves along the scale, following the reading direction." },
  ],
  responsive: ["Five 44px discs (~236px) fit a phone; the end labels sit under the first and last disc."],
};

export default doc;
