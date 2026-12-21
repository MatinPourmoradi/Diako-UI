import type { ComponentDoc } from "../../types.ts";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Period from "./examples/period.tsx";
import periodCode from "./examples/period.tsx?raw";
import Figures from "./examples/figures.tsx";
import figuresCode from "./examples/figures.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Figures",
      description:
        "Unit before or after, a secondary unit, decimals. On an ink tile the unit takes gauge-arc. A string value is shown as it is (no count-up).",
      Component: Figures,
      code: figuresCode,
    },
    {
      title: "Period switch",
      description: "Switch the period: the figure follows the value and counts again.",
      Component: Period,
      code: periodCode,
    },
    {
      title: "Figure sizes",
      description: "md 28, lg 40, xl 56 and hero 72 px. Use hero for the one headline figure of a dashboard.",
      Component: Sizes,
      code: sizesCode,
    },
  ],
  responsive: [
    "Figure sizes are fluid where the type is (display sizes clamp between phone and desktop).",
    "See the BentoGrid page for StatTiles in a full dashboard, including the period switch.",
  ],
};

export default doc;
