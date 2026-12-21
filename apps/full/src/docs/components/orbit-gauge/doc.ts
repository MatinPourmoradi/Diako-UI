import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Gauges from "./examples/gauges.tsx";
import gaugesCode from "./examples/gauges.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sizes",
      description: "168 and 112px. Change the value: the arc eases to it. It is a meter for screen readers.",
      Component: Gauges,
      code: gaugesCode,
    },
    {
      title: "Live value",
      description: "Drag the slider: the orbit sweeps to the new value.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: [
    "Fixed size; place it in a transparent tile so the circle breaks the bento grid.",
    "Use sm in short tiles and on phones.",
  ],
};

export default doc;
