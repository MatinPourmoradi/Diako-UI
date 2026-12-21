import type { ComponentDoc } from "../../types.ts";
import Align from "./examples/align.tsx";
import alignCode from "./examples/align.tsx?raw";
import InteractiveAndSplit from "./examples/interactive-and-split.tsx";
import interactiveAndSplitCode from "./examples/interactive-and-split.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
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
    {
      title: "Alignment",
      description: 'align="center" centres the content of a tile, for a single figure or an empty state.',
      Component: Align,
      code: alignCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "An interactive tile is one focusable link or button." }],
  responsive: [
    "Tiles fill their BentoGrid cell; padding (pad-tile) stays the same at every width.",
    "The hover lift only runs on devices that can hover.",
  ],
};

export default doc;
