import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sizes, tones and loading",
      description:
        "40, 64 and 96px. The value in the centre uses locale digits; the ring fills clockwise from 12 o’clock and eases to new values. Without a value it spins (indeterminate).",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Live value",
      description: "The arc glides to each value and the centre counts. The second ring has a custom label.",
      Component: Live,
      code: liveCode,
    },
  ],
  responsive: ["Fixed sizes; don’t go below 40px with a label."],
};

export default doc;
