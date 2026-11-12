import type { ComponentDoc } from "../../types.ts";
import Interactive from "./examples/interactive.tsx";
import interactiveCode from "./examples/interactive.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/card.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Variants",
      description:
        "Outline by default (border, no shadow). Header actions sit at inline-end; the footer is ruled off.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Interactive",
      description: "A whole card as one link through render.",
      Component: Interactive,
      code: interactiveCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "An interactive card is one focusable link or button." }],
  responsive: [
    "Cards fill their container; put them in a Grid (gap-grid) or stack them.",
    "Header actions stay at inline-end; long titles wrap rather than truncate.",
  ],
};

export default doc;
