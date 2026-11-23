import type { ComponentDoc } from "../../types.ts";
import Activity from "./examples/activity.tsx";
import activityCode from "./examples/activity.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Rhythm in a tile",
      description:
        "Bars grow from the midline, 12ms apart. The highlight is violet on light tiles and lime on ink. Hover a bar for its value.",
      Component: Activity,
      code: activityCode,
    },
  ],
  responsive: [
    "Bars share the width (max 6px each); 12–32 bars fit any tile.",
    "Always left to right, in both directions: it is time.",
  ],
};

export default doc;
