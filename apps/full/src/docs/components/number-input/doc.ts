import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import FormatsAndSizes from "./examples/formats-and-sizes.tsx";
import formatsAndSizesCode from "./examples/formats-and-sizes.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/number-input.tsx",
      "packages/ui/src/components/ui/field-box.ts",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/lib/format.ts",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "With a unit and limits",
      description: "Base UI NumberField. The value is null while the field is empty.",
      Component: Basics,
      code: basicsCode,
    },
    { title: "Formats and sizes", Component: FormatsAndSizes, code: formatsAndSizesCode },
  ],
  keyboard: [
    { keys: "↑ / ↓", action: "Steps the value by step." },
    { keys: "Shift + ↑ / ↓", action: "Steps by ten times step." },
    { keys: "Home / End", action: "Jumps to min / max when they are set." },
  ],
  responsive: [
    "Fills its container; the steppers stay at inline-end. On phones the numeric keyboard opens.",
    "Steppers are 32px; use size lg on touch-first forms.",
  ],
};

export default doc;
