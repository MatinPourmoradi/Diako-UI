import type { ComponentDoc } from "../../types.ts";
import Runs from "./examples/runs.tsx";
import runsCode from "./examples/runs.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Hero trend",
      description:
        "KPIs and a headline on top; one focused violet line over muted bars, with the other series as thin muted lines on the same scale. Legend buttons move the focus. Markers flag events. Drag the scrubber to light up a span of bars; the period switch sits under the plot.",
      Component: Runs,
      code: runsCode,
    },
    {
      title: "Loading, empty and bars only",
      description: "Loading shows skeletons in place; an empty period shows an EmptyState inside the plot.",
      Component: States,
      code: statesCode,
    },
  ],
  keyboard: [
    {
      keys: "Tab",
      action: "Moves through legend buttons, scrubber handles, the period switch and “View as table”.",
    },
    { keys: "Enter / Space", action: "Focuses a series from the legend." },
    { keys: "Arrow keys", action: "Move a scrubber handle by one point." },
  ],
  responsive: [
    "The plot fills its container and redraws on resize; axis labels thin out when they would collide.",
    "Stats and headline wrap onto separate rows on narrow screens.",
  ],
};

export default doc;
