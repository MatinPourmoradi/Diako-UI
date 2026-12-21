import type { ComponentDoc } from "../../types.ts";
import ToneList from "./examples/tones.tsx";
import toneListCode from "./examples/tones.tsx?raw";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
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
    {
      title: "Live upload",
      description:
        "The bar glides to each new value; at 100 it turns success. Start it again with the button.",
      Component: Live,
      code: liveCode,
    },
    {
      title: "Tones with labels",
      description: "Each tone with its label and value.",
      Component: ToneList,
      code: toneListCode,
    },
  ],
  responsive: [
    "Fills its container's width; the label and value share one row and wrap only if very narrow.",
  ],
};

export default doc;
