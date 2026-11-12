import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Indeterminate from "./examples/indeterminate.tsx";
import indeterminateCode from "./examples/indeterminate.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/checkbox.tsx",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (check-pop animation)",
    ],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Label, description and states",
      description: "Checked is the selection colour; the box pops and the tick draws itself.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Indeterminate parent",
      description: "Toggle the children: the parent shows a dash while only some are checked.",
      Component: Indeterminate,
      code: indeterminateCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the checkbox." },
    { keys: "Space", action: "Toggles it." },
  ],
  responsive: [
    "The whole label is the click target; keep 12px (gap-3) between stacked checkboxes on touch screens.",
    "Long labels wrap beside the box; the box stays on the first line.",
  ],
};

export default doc;
