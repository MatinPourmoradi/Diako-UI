import type { ComponentDoc } from "../../types.ts";
import Pill from "./examples/pill.tsx";
import pillCode from "./examples/pill.tsx?raw";
import Underline from "./examples/underline.tsx";
import underlineCode from "./examples/underline.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/tabs.tsx",
      "packages/ui/src/components/ui/badge.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Underline",
      description:
        "Sections of one page. The ink underline glides to the active tab; a count rides in a small Badge. A disabled tab stays focusable so it can be discovered, but it never activates.",
      Component: Underline,
      code: underlineCode,
    },
    {
      title: "Pill",
      description: "Sibling views inside one page: the selection pill glides behind the labels.",
      Component: Pill,
      code: pillCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the active tab, then into its panel." },
    { keys: "Arrow keys", action: "Move between tabs and activate them, following the reading direction." },
    { keys: "Home / End", action: "Jump to the first or last tab." },
  ],
  responsive: [
    "The tab row never wraps: on narrow screens it scrolls sideways, and the indicator scrolls with it.",
    "Keep labels to one or two words so most rows fit a phone without scrolling.",
  ],
};

export default doc;
