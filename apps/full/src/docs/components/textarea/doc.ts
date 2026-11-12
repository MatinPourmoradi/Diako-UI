import type { ComponentDoc } from "../../types.ts";
import OverLimit from "./examples/over-limit.tsx";
import overLimitCode from "./examples/over-limit.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/textarea.tsx",
      "packages/ui/src/components/ui/field-box.ts",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/lib/format.ts",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Resizable and auto-grow",
      description:
        "autoGrow uses CSS field-sizing (no JavaScript measuring) and caps at 20rem; older browsers keep the fixed height.",
      Component: Variants,
      code: variantsCode,
    },
    { title: "Over the limit", Component: OverLimit, code: overLimitCode },
  ],
  responsive: [
    "Fills its container's width. Prefer autoGrow on phones, where a resize handle is hard to grab.",
    "The counter uses the locale's digits (Persian digits in FA).",
  ],
};

export default doc;
