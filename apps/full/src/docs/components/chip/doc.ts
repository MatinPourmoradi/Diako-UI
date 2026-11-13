import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/chip.tsx",
      "packages/ui/src/components/ui/status-icons.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Filters and removable tags",
      description:
        "`selected` makes a toggle chip (aria-pressed) that takes the selection colour. `onRemove` adds × at inline-end as a sibling button named “Remove {label}”.",
      Component: Basics,
      code: basicsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the chip, then to its remove button." },
    { keys: "Enter / Space", action: "Toggles the chip, or removes it from the × button." },
  ],
  responsive: [
    "Chips wrap within their row; a long label truncates inside the pill instead of stretching it.",
  ],
};

export default doc;
