import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Counts from "./examples/counts.tsx";
import countsCode from "./examples/counts.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Filled, current and remaining",
      description:
        "The current unit is lime with an ink ring. Dots scale in 12ms apart the first time they are seen (at most 60 animate).",
      Component: Counts,
      code: countsCode,
    },
    {
      title: "Live count",
      description: "Add and remove: dots fill one by one; current marks today.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: [
    "Fixed 10px dots; choose columns so the grid fits the narrowest tile (10 columns ≈ 145px).",
    "Above ~100 units use Progress instead.",
  ],
};

export default doc;
