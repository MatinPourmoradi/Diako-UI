import type { ComponentDoc } from "../../types.ts";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Horizontal from "./examples/horizontal.tsx";
import horizontalCode from "./examples/horizontal.tsx?raw";
import Vertical from "./examples/vertical.tsx";
import verticalCode from "./examples/vertical.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Stacked",
      description: "The legend names the question. The inner dot scales in with a small overshoot.",
      Component: Vertical,
      code: verticalCode,
    },
    { title: "Inline", Component: Horizontal, code: horizontalCode },
    {
      title: "Sizes",
      description: "Set once on the group: disc 16, 20 (default) or 24 px.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Tones",
      description: "The chosen disc takes the tone.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Controlled",
      description: "The choice drives the rest of the form. Arrow keys move the selection.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled",
      description: "One option, or the whole group.",
      Component: Disabled,
      code: disabledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves into the group (to the selected option); the group is one tab stop." },
    { keys: "↑ ↓ ← →", action: "Moves and selects; left and right follow the reading direction in RTL." },
  ],
  responsive: [
    "Inline groups wrap onto more lines on narrow screens; stacked is safer with more than three options.",
    "With more than five options, use a Select.",
  ],
};

export default doc;
