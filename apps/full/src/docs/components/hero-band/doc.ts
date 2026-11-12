import type { ComponentDoc } from "../../types.ts";
import Home from "./examples/home.tsx";
import homeCode from "./examples/home.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/signature/hero-band.tsx",
      "packages/ui/src/components/signature/date-disc.tsx",
      "packages/ui/src/components/ui/divider.tsx",
      "packages/ui/src/components/ui/kbd.tsx",
      "packages/ui/src/lib/motion.ts (useTypeOnce)",
      "packages/ui/src/lib/format.ts",
    ],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "The home dashboard band",
      description:
        "Date, the one forward action, round actions, and the greeting with a command prompt. The prompt's focus is where a CommandPalette opens.",
      Component: Home,
      code: homeCode,
    },
  ],
  keyboard: [
    { keys: "Mod + K", action: "Focuses the prompt from anywhere on the page." },
    { keys: "Tab", action: "CTA, round actions, then the prompt; the typing effect never delays focus." },
  ],
  responsive: [
    "The date and actions wrap above the greeting on narrow screens; the prompt keeps at least 280px.",
    "Top of the home dashboard only; other pages use PageHeader.",
  ],
};

export default doc;
