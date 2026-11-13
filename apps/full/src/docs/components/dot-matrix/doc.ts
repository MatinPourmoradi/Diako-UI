import type { ComponentDoc } from "../../types.ts";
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
  ],
  responsive: [
    "Fixed 10px dots; choose columns so the grid fits the narrowest tile (10 columns ≈ 145px).",
    "Above ~100 units use Progress instead.",
  ],
};

export default doc;
