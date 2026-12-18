import type { ComponentDoc } from "../../types.ts";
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
  ],
  responsive: ["220px wide by default; it scales down with its container."],
};

export default doc;
