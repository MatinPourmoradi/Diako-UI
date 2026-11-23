import type { ComponentDoc } from "../../types.ts";
import Bars from "./examples/bars.tsx";
import barsCode from "./examples/bars.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tones, sizes and indeterminate",
      description:
        "Advance the upload: the fill scales from inline-start (never animating width), so in RTL it grows from the start edge too.",
      Component: Bars,
      code: barsCode,
    },
  ],
  responsive: [
    "Fills its container's width; the label and value share one row and wrap only if very narrow.",
  ],
};

export default doc;
