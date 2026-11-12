import type { ComponentDoc } from "../../types.ts";
import CountsAndDeltas from "./examples/counts-and-deltas.tsx";
import countsAndDeltasCode from "./examples/counts-and-deltas.tsx?raw";
import DotAndIcon from "./examples/dot-and-icon.tsx";
import dotAndIconCode from "./examples/dot-and-icon.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/badge.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (badge-pop animation)",
    ],
    dependencies: ["class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Tones, solid and soft",
      description: "Solid for counts and strong status; soft (tint + tone text) for quiet status and alerts.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Dot, icon and size",
      description: "md is 22px, sm 18px. The dot or icon sits at inline-start.",
      Component: DotAndIcon,
      code: dotAndIconCode,
    },
    {
      title: "Counts and deltas",
      description: "Click Add request: the count pops on every change. up and down are the KPI delta tones.",
      Component: CountsAndDeltas,
      code: countsAndDeltasCode,
    },
  ],
  responsive: [
    "Fixed height; labels never wrap. Keep them to one word or a number.",
    "In tight rows (tables on phones) prefer sm, or a StatusDot.",
  ],
};

export default doc;
