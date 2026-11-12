import type { ComponentDoc } from "../../types.ts";
import Figures from "./examples/figures.tsx";
import figuresCode from "./examples/figures.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/stat-tile.tsx",
      "packages/ui/src/components/signature/figure.tsx",
      "packages/ui/src/components/signature/tile.tsx",
      "packages/ui/src/components/ui/select.tsx",
      "packages/ui/src/lib/motion.ts (useCountUp)",
      "packages/ui/src/lib/format.ts",
    ],
    dependencies: ["@base-ui/react", "gsap", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Figures",
      description:
        "Unit before or after, a secondary unit, decimals. On an ink tile the unit takes gauge-arc. A string value is shown as it is (no count-up).",
      Component: Figures,
      code: figuresCode,
    },
  ],
  responsive: [
    "Figure sizes are fluid where the type is (display sizes clamp between phone and desktop).",
    "See the BentoGrid page for StatTiles in a full dashboard, including the period switch.",
  ],
};

export default doc;
