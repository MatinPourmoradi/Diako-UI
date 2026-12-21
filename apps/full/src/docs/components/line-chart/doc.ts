import type { ComponentDoc } from "../../types.ts";
import SmoothGaps from "./examples/smooth-gaps.tsx";
import smoothGapsCode from "./examples/smooth-gaps.tsx?raw";
import Revenue from "./examples/revenue.tsx";
import revenueCode from "./examples/revenue.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "This year against last year",
      description:
        "The previous period is a thin dashed line (dashed, not only lighter). Hover for a guide, a dot on each series and a tooltip; legend items toggle series. Curves are monotone, so they never overshoot the data. Lines draw in when first seen.",
      Component: Revenue,
      code: revenueCode,
    },
    {
      title: "Smooth, dashed and gaps",
      description: "smooth rounds the line, dashed marks a forecast, null leaves a gap for missing days.",
      Component: SmoothGaps,
      code: smoothGapsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Reaches the legend toggles and “View as table”." },
    { keys: "Enter / Space", action: "Shows or hides a series." },
  ],
  responsive: [
    "Fills its container’s width and redraws on resize; x labels thin out when they would collide.",
  ],
};

export default doc;
