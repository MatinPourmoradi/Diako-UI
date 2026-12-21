import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Single from "./examples/single.tsx";
import singleCode from "./examples/single.tsx?raw";
import Grouped from "./examples/grouped.tsx";
import groupedCode from "./examples/grouped.tsx?raw";
import Horizontal from "./examples/horizontal.tsx";
import horizontalCode from "./examples/horizontal.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "One series",
      description:
        "Bars are muted with the focused one in violet (the last by default); hovering moves the focus and shows a tooltip. Bars start at zero and grow together from the baseline when first seen.",
      Component: Single,
      code: singleCode,
    },
    {
      title: "Grouped and stacked",
      description:
        "Up to five series in a fixed colour order (violet, ink, amber, blue, green, checked for colour-blind separation), a legend, and a 2px surface gap between bars and segments. “View as table” shows the same numbers.",
      Component: Grouped,
      code: groupedCode,
    },
    {
      title: "Horizontal",
      description: "For long category names: labels at the start, bars grow from it.",
      Component: Horizontal,
      code: horizontalCode,
    },
    {
      title: "Live data",
      description:
        "Shuffle the numbers and the bars animate to their new height; switch grouped and stacked.",
      Component: Live,
      code: liveCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Reaches the “View as table” button; the table carries every value." }],
  responsive: [
    "The chart fills its container’s width and redraws on resize; category labels thin out when they would collide.",
  ],
};

export default doc;
