import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/select.tsx",
      "packages/ui/src/components/ui/field-box.ts",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "In a form",
      description:
        "The list grows from the trigger; the selected option is 600 weight with a check at inline-end.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Sizes, soft, invalid and disabled",
      Component: Variants,
      code: variantsCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space / ↓", action: "Opens the list on the trigger." },
    { keys: "↑ / ↓", action: "Moves the highlight; typing jumps to a matching option." },
    { keys: "Enter", action: "Selects the highlighted option and closes." },
    { keys: "Escape", action: "Closes without changing, and returns focus to the trigger." },
  ],
  responsive: [
    "The list is at least as wide as the trigger and never taller than the space available.",
    "Below sm, long lists read better in a BottomSheet (built later).",
  ],
};

export default doc;
