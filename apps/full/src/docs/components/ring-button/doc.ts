import type { ComponentDoc } from "../../types.ts";
import Interactions from "./examples/interactions.tsx";
import interactionsCode from "./examples/interactions.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/ring-button.tsx",
      "packages/ui/src/components/ui/unread-dot.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (bell-swing, ping-thrice)",
    ],
    dependencies: ["class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Micro-interactions",
      description: "turn, tilt (leans toward inline-end in both directions) and ring. One per button.",
      Component: Interactions,
      code: interactionsCode,
    },
    {
      title: "Sizes and variants",
      description: "36, 48 and 64px. Ring on tiles, solid on the canvas, ink for emphasis.",
      Component: Variants,
      code: variantsCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter / Space", action: "A native button; the label is required." }],
  responsive: [
    "48px (the default) meets the touch target; use sm only beside a larger primary control.",
    "Hover interactions only run on devices that can hover.",
  ],
};

export default doc;
