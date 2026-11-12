import type { ComponentDoc } from "../../types.ts";
import Activity from "./examples/activity.tsx";
import activityCode from "./examples/activity.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/wave-bars.tsx",
      "packages/ui/src/lib/motion.ts (useReveal)",
      'packages/ui/src/styles/globals.css (data-reveal-style="grow")',
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Rhythm in a tile",
      description:
        "Bars grow from the midline, 12ms apart. The highlight is violet on light tiles and lime on ink. Hover a bar for its value.",
      Component: Activity,
      code: activityCode,
    },
  ],
  responsive: [
    "Bars share the width (max 6px each); 12–32 bars fit any tile.",
    "Always left to right, in both directions: it is time.",
  ],
};

export default doc;
