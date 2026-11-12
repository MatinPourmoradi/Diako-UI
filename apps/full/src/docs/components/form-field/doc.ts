import type { ComponentDoc } from "../../types.ts";
import RowLayout from "./examples/row-layout.tsx";
import rowLayoutCode from "./examples/row-layout.tsx?raw";
import Validation from "./examples/validation.tsx";
import validationCode from "./examples/validation.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/form-field.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Required, hint and error",
      description:
        "Tab out of the empty field, or submit. The error replaces the hint, is announced, and clears as you fix it.",
      Component: Validation,
      code: validationCode,
    },
    {
      title: "Row layout",
      description: "For settings pages. The disabled field keeps a readable label.",
      Component: RowLayout,
      code: rowLayoutCode,
    },
  ],
  keyboard: [{ keys: "Click label", action: "Focuses the control (the label is linked by Base UI Field)." }],
  responsive: [
    "Stack layout everywhere; row layout from sm up, stacked below.",
    "Stack fields with gap-5 and separate groups with an h4 and gap-8.",
  ],
};

export default doc;
