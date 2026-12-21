import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Activity from "./examples/activity.tsx";
import activityCode from "./examples/activity.tsx?raw";
import Compact from "./examples/compact.tsx";
import compactCode from "./examples/compact.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Request history",
      description:
        "Newest first, as an ordered list. Tone marks only state changes; the rest stay neutral. Items added after the first render fade in from above: press “Add event”.",
      Component: Activity,
      code: activityCode,
    },
    {
      title: "Compact, grouped by day",
      description:
        'variant="compact" uses 8px dots for dense feeds; TimelineGroup puts a day label over its events.',
      Component: Compact,
      code: compactCode,
    },
    {
      title: "Adding events",
      description: "New events arrive at the top. Press the button to add one.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: ["The rail stays at inline-start; text and quotes wrap within the column."],
};

export default doc;
