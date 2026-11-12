import type { ComponentDoc } from "../../types.ts";
import Promos from "./examples/promos.tsx";
import promosCode from "./examples/promos.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/promo-tile.tsx",
      "packages/ui/src/components/signature/ring-button.tsx",
      "packages/ui/src/components/signature/tile.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Brand and ink",
      description:
        "Dismiss the first: it scales to 0.96 and fades, then it is removed. The pill pattern never moves.",
      Component: Promos,
      code: promosCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Reaches the CTA, then the dismiss button." }],
  responsive: [
    "Text keeps to 60% of the tile so the pattern shows; on phones give the tile a full row.",
    "One per page.",
  ],
};

export default doc;
