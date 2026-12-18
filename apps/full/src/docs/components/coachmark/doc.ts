import type { ComponentDoc } from "../../types.ts";
import Tip from "./examples/tip.tsx";
import tipCode from "./examples/tip.tsx?raw";
import Tour from "./examples/tour.tsx";
import tourCode from "./examples/tour.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tour",
      description:
        "Tour shows one Coachmark per step with dots, Skip and Next; the last step says Done. The target gets a focus ring and scrolls into view.",
      Component: Tour,
      code: tourCode,
    },
    {
      title: "Single tip",
      description: "Without step, a Coachmark announces one new feature with a single Got it button.",
      Component: Tip,
      code: tipCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves between Skip and Next." },
    { keys: "Escape", action: "Ends the tour (same as Skip); focus returns to the target." },
  ],
  responsive: [
    "It flips and shifts to stay inside the viewport, and the target scrolls into view at each step.",
    "Keep tours to 3–5 steps, started from a button or on first run only.",
  ],
};

export default doc;
