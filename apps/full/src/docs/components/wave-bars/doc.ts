import type { ComponentDoc } from "../../types.ts";
import Range from "./examples/range.tsx";
import rangeCode from "./examples/range.tsx?raw";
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
    {
      title: "Highlight a range",
      description: "highlight takes a list of bars or a from–to range, such as working hours.",
      Component: Range,
      code: rangeCode,
    },
  ],
  responsive: [
    "Bars share the width (max 6px each); 12–32 bars fit any tile.",
    "Always left to right, in both directions: it is time.",
  ],
};

export default doc;
