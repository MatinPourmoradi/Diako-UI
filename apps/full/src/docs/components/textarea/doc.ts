import type { ComponentDoc } from "../../types.ts";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";
import Validation from "./examples/validation.tsx";
import validationCode from "./examples/validation.tsx?raw";
import OverLimit from "./examples/over-limit.tsx";
import overLimitCode from "./examples/over-limit.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Resizable and auto-grow",
      description:
        "autoGrow uses CSS field-sizing (no JavaScript measuring) and caps at 20rem; older browsers keep the fixed height.",
      Component: Variants,
      code: variantsCode,
    },
    { title: "Over the limit", Component: OverLimit, code: overLimitCode },
    {
      title: "With a label and validation",
      description: "In a FormField: label, hint and an error once the text is too short.",
      Component: Validation,
      code: validationCode,
    },
    {
      title: "Disabled and read-only",
      Component: States,
      code: statesCode,
    },
  ],
  responsive: [
    "Fills its container's width. Prefer autoGrow on phones, where a resize handle is hard to grab.",
    "The counter uses the locale's digits (Persian digits in FA).",
  ],
};

export default doc;
