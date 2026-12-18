import type { ComponentDoc } from "../../types.ts";
import Input from "./examples/input.tsx";
import inputCode from "./examples/input.tsx?raw";
import ReadOnly from "./examples/read-only.tsx";
import readOnlyCode from "./examples/read-only.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Collecting a score",
      description: "A radio group of five stars (Base UI RadioGroup). value 0 means nothing chosen yet.",
      Component: Input,
      code: inputCode,
    },
    {
      title: "Read-only",
      description: "Fractional scores round down to whole stars; the label carries the exact number.",
      Component: ReadOnly,
      code: readOnlyCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the stars; the group is one tab stop." },
    { keys: "← / →", action: "Moves and chooses, following the reading direction." },
  ],
  responsive: [
    "Five 24px stars (~128px) fit anywhere; the label wraps under them only if the row is too narrow.",
  ],
};

export default doc;
