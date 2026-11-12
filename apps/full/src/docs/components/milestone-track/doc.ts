import type { ComponentDoc } from "../../types.ts";
import Releases from "./examples/releases.tsx";
import releasesCode from "./examples/releases.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/milestone-track.tsx",
      "packages/ui/src/lib/motion.ts (useReveal)",
      'packages/ui/src/styles/globals.css (data-reveal-style="milestones")',
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Past, current and next",
      description:
        "Past flags are grey, the current one violet, the next one outlined on a dashed stem. Stems grow, then flags fade in.",
      Component: Releases,
      code: releasesCode,
    },
  ],
  responsive: [
    "Needs about 256px; keep 2–6 milestones so flags do not crowd on phones.",
    "Stem heights alternate so neighbouring flags never collide.",
    "Time runs left to right in both directions; the dates are read from the list for screen readers.",
  ],
};

export default doc;
