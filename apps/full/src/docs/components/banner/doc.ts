import type { ComponentDoc } from "../../types.ts";
import Banners from "./examples/banners.tsx";
import bannersCode from "./examples/banners.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/banner.tsx",
      "packages/ui/src/components/ui/dismiss-collapse.tsx",
      "packages/ui/src/components/ui/status-icons.tsx",
      "packages/ui/src/components/ui/icon-button.tsx (+ button, spinner, tooltip)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Full width and inset",
      description:
        "Ink by default; danger is an alert for outages. Pass dismissKey to remember a dismissal across visits.",
      Component: Banners,
      code: bannersCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "Reaches the link, then the dismiss button." }],
  responsive: ["The text stays centred and wraps on phones; the dismiss button keeps to inline-end."],
};

export default doc;
