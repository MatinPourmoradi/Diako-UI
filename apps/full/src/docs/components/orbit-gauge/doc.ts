import type { ComponentDoc } from "../../types.ts";
import Gauges from "./examples/gauges.tsx";
import gaugesCode from "./examples/gauges.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/orbit-gauge.tsx",
      "packages/ui/src/lib/motion.ts (useSeen)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Sizes",
      description: "168 and 112px. Change the value: the arc eases to it. It is a meter for screen readers.",
      Component: Gauges,
      code: gaugesCode,
    },
  ],
  responsive: [
    "Fixed size; place it in a transparent tile so the circle breaks the bento grid.",
    "Use sm in short tiles and on phones.",
  ],
};

export default doc;
