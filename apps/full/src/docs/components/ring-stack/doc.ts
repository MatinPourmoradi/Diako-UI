import type { ComponentDoc } from "../../types.ts";
import Two from "./examples/two.tsx";
import twoCode from "./examples/two.tsx?raw";
import Compliance from "./examples/compliance.tsx";
import complianceCode from "./examples/compliance.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Three ratios",
      description: "Rings draw outward-in, 120ms apart. The legend carries the same values as text.",
      Component: Compliance,
      code: complianceCode,
    },
    {
      title: "Two rings",
      description: "Two or three rings; center holds any summary.",
      Component: Two,
      code: twoCode,
    },
  ],
  responsive: [
    "The legend sits beside the rings and wraps below them when the tile is narrow.",
    "More than three series: use a BarChart.",
  ],
};

export default doc;
