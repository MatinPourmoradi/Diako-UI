import type { ComponentDoc } from "../../types.ts";
import Activity from "./examples/activity.tsx";
import activityCode from "./examples/activity.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Activity by weekday and hour",
      description:
        "Five steps of one violet ramp, light to dark, so the grid survives greyscale; empty cells stay sunken. Hover a cell for its exact value, or open the table for all of them.",
      Component: Activity,
      code: activityCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Reaches “View as table”, where every value can be read." }],
  responsive: [
    "Cells shrink with the container and stay square; hour labels thin out when they would collide.",
  ],
};

export default doc;
