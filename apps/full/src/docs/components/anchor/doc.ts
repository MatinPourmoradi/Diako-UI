import type { ComponentDoc } from "../../types.ts";
import InAContainer from "./examples/in-a-container.tsx";
import inAContainerCode from "./examples/in-a-container.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/anchor.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/lib/motion.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "In a scrolling container",
      description:
        "Scroll the box or click an item. Every page of this site also uses Anchor for its “On this page” list.",
      Component: InAContainer,
      code: inAContainerCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the items." },
    { keys: "Enter", action: "Jumps to the section and moves focus to it; the URL hash updates." },
  ],
  responsive: [
    "Wide screens: a sticky rail at inline-end of the content (this site does this from xl).",
    "Narrow screens: put it in a collapsible “On this page” tile above the content and close it on navigate (onNavigate).",
    "Targets need scroll-margin-top (scroll-mt-*) when a sticky header covers the top of the page.",
  ],
};

export default doc;
