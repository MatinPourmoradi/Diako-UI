import type { ComponentDoc } from "../../types.ts";
import Horizontal from "./examples/horizontal.tsx";
import horizontalCode from "./examples/horizontal.tsx?raw";
import Vertical from "./examples/vertical.tsx";
import verticalCode from "./examples/vertical.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/radio.tsx",
      "packages/ui/src/components/ui/checkbox.tsx (shared ChoiceLabel)",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Stacked",
      description: "The legend names the question. The inner dot scales in with a small overshoot.",
      Component: Vertical,
      code: verticalCode,
    },
    { title: "Inline", Component: Horizontal, code: horizontalCode },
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
