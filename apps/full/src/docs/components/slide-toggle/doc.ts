import type { ComponentDoc } from "../../types.ts";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Period from "./examples/period.tsx";
import periodCode from "./examples/period.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Period switch",
      description:
        "The thumb glides (duration-slow, ease-expo) and mirrors in RTL. The theme and language switches of this site are SlideToggles too.",
      Component: Period,
      code: periodCode,
    },
    {
      title: "Controlled",
      description:
        "The value lives in your state: the readout and the reset button use it. The thumb glides to the new option.",
      Component: Controlled,
      code: controlledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the selected option; the toggle is one tab stop." },
    { keys: "← / →", action: "Selects the previous / next option, following the reading direction." },
  ],
  responsive: [
    "Options are equal width (at least 4rem); keep 2–5 short labels so it fits a phone.",
    "More than five options: use a Select.",
  ],
};

export default doc;
