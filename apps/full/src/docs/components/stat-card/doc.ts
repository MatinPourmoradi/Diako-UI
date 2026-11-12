import type { ComponentDoc } from "../../types.ts";
import Hero from "./examples/hero.tsx";
import heroCode from "./examples/hero.tsx?raw";
import Kpis from "./examples/kpis.tsx";
import kpisCode from "./examples/kpis.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/stat-card.tsx",
      "packages/ui/src/components/signature/figure.tsx",
      "packages/ui/src/components/ui/badge.tsx",
      "packages/ui/src/components/ui/skeleton.tsx",
      "packages/ui/src/lib/motion.ts (useCountUp)",
      "packages/ui/src/lib/format.ts",
    ],
    dependencies: ["gsap", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "A KPI row",
      description: "Numbers count up on first view; deltas carry their sign. Reload to see the skeletons.",
      Component: Kpis,
      code: kpisCode,
    },
    {
      title: "Hero",
      description: "72px, centred: the one headline figure.",
      Component: Hero,
      code: heroCode,
    },
  ],
  responsive: [
    "A KPI row is 4 across on desktop and 2 across on phones (grid-cols-2 md:grid-cols-4).",
    "The badge wraps under the value when the column is narrow.",
  ],
};

export default doc;
