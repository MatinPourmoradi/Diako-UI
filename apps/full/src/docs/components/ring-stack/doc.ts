import type { ComponentDoc } from "../../types.ts";
import Compliance from "./examples/compliance.tsx";
import complianceCode from "./examples/compliance.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/ring-stack.tsx",
      "packages/ui/src/lib/motion.ts (useSeen)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Three ratios",
      description: "Rings draw outward-in, 120ms apart. The legend carries the same values as text.",
      Component: Compliance,
      code: complianceCode,
    },
  ],
  responsive: [
    "The legend sits beside the rings and wraps below them when the tile is narrow.",
    "More than three series: use a BarChart.",
  ],
};

export default doc;
