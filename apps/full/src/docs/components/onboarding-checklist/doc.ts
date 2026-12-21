import type { ComponentDoc } from "../../types.ts";
import Complete from "./examples/complete.tsx";
import completeCode from "./examples/complete.tsx?raw";
import Setup from "./examples/setup.tsx";
import setupCode from "./examples/setup.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Workspace setup",
      description:
        "The first step not done is current: a sunken row with its one action. Finish the steps: each check pops, and at 100% the card fades out and a Toast confirms.",
      Component: Setup,
      code: setupCode,
    },
    {
      title: "Finishing the list",
      description: "Do the steps: the ring fills, and at 100% the card fades out and a toast confirms.",
      Component: Complete,
      code: completeCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Reaches the current step’s action and the dismiss button." },
    { keys: "Enter / Space", action: "Runs the focused action." },
  ],
  responsive: ["Fills its column; descriptions wrap under the step title."],
};

export default doc;
