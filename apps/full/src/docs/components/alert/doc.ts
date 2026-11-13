import type { ComponentDoc } from "../../types.ts";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tones",
      description:
        "Each tone has its own icon in a raised disc. Dismiss the red one: it fades, then the space collapses (no shaking, no jump).",
      Component: Tones,
      code: tonesCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "Reaches the actions and the dismiss button." }],
  responsive: [
    "Alerts fill their container; text and actions wrap. Stack at most two; summarise beyond that.",
  ],
};

export default doc;
