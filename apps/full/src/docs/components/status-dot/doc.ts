import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/status-dot.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (live-pulse animation)",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    { title: "Tones", description: "Always a dot and a word.", Component: Tones, code: tonesCode },
    {
      title: "Live",
      description: "pulse marks a live state and stops the moment it ends. Static under reduced motion.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: ["The word may truncate in narrow table cells (truncate); the dot never shrinks."],
};

export default doc;
