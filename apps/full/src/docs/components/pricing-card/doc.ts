import type { ComponentDoc } from "../../types.ts";
import Current from "./examples/current.tsx";
import currentCode from "./examples/current.tsx?raw";
import Plans from "./examples/plans.tsx";
import plansCode from "./examples/plans.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Plan set with a billing switch",
      description:
        "2–4 cards in a Grid, one featured (ink with a lime action). The current plan’s action is disabled. The billing period is a SegmentedControl above the set, and prices show by default.",
      Component: Plans,
      code: plansCode,
    },
    {
      title: "Current and loading",
      description: "current shows the plan you are on; the CTA can load while checkout starts.",
      Component: Current,
      code: currentCode,
    },
  ],
  responsive: ["One column on phones, then as many as the Grid gives; cards in a row share their height."],
};

export default doc;
