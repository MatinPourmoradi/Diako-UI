import type { ComponentDoc } from "../../types.ts";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/cta-button.tsx",
      "packages/ui/src/lib/motion.ts (useMagnetic)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "gsap", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Tones and sizes",
      description:
        "Ink by default, brand for a promotional step, accent on ink or brand tiles. 48 and 40px. Use render for a link.",
      Component: Tones,
      code: tonesCode,
    },
  ],
  keyboard: [
    { keys: "Tab / Enter", action: "A real button (or link with render); the arrow is decorative." },
  ],
  responsive: [
    "The label never wraps; on phones put the CtaButton on its own row (w-full sm:w-auto keeps the disc at inline-end).",
    "The magnetic pull only runs with a fine pointer and never under reduced motion.",
  ],
};

export default doc;
