import type { ComponentDoc } from "../../types.ts";
import Details from "./examples/details.tsx";
import detailsCode from "./examples/details.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Four edges",
      description:
        "end (the default) and start are logical: end is the right in LTR and the left in RTL. top and bottom slide vertically. It floats gap-bento (12px) from the viewport and keeps its edge while closing, even if `side` changes.",
      Component: Details,
      code: detailsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Cycles through the drawer; focus stays inside while it is open." },
    { keys: "Escape", action: "Closes it and returns focus to the trigger." },
  ],
  responsive: [
    "Side drawers are 420px wide and never more than half the viewport; top and bottom ones are at most 85% of its height.",
    "Below 640px every drawer meets the screen edges.",
    "On touch screens, swipe toward its edge to dismiss.",
  ],
};

export default doc;
