import type { ComponentDoc } from "../../types.ts";
import InteractiveAndSplit from "./examples/interactive-and-split.tsx";
import interactiveAndSplitCode from "./examples/interactive-and-split.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/signature/tile.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Tones",
      description:
        "One ink tile and at most one brand or accent tile per view. Ghost is the dashed add-tile.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Interactive and split",
      description: "An interactive tile is a single link or button. SplitTile stacks two tiles in one shape.",
      Component: InteractiveAndSplit,
      code: interactiveAndSplitCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "An interactive tile is one focusable link or button." }],
  responsive: [
    "Tiles fill their BentoGrid cell; padding (pad-tile) stays the same at every width.",
    "The hover lift only runs on devices that can hover.",
  ],
};

export default doc;
