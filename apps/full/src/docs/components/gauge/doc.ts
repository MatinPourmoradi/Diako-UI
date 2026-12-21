import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Thresholds from "./examples/thresholds.tsx";
import thresholdsCode from "./examples/thresholds.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Thresholds",
      description:
        'Tone follows thresholds and always comes with a word. danger above warning means higher is worse (capacity); danger below warning means lower is worse (compliance). Exposed as role="meter" with the value and state as its text.',
      Component: Thresholds,
      code: thresholdsCode,
    },
    {
      title: "Live value",
      description:
        "Drag the slider: the needle moves and the state flips to warning and danger at the thresholds.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: ["220px wide by default; it scales down with its container."],
};

export default doc;
