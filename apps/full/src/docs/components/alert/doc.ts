import type { ComponentDoc } from "../../types.ts";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/alert.tsx",
      "packages/ui/src/components/ui/dismiss-collapse.tsx",
      "packages/ui/src/components/ui/status-icons.tsx",
      "packages/ui/src/components/ui/icon-button.tsx (+ button, spinner, tooltip)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Tones",
      description:
        "Each tone has its own icon in a raised disc. Dismiss the red one: it fades, then the space collapses (no shaking, no jump).",
      Component: Tones,
      code: tonesCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "Reaches the actions and the dismiss button." }],
  responsive: [
    "Alerts fill their container; text and actions wrap. Stack at most two; summarise beyond that.",
  ],
};

export default doc;
