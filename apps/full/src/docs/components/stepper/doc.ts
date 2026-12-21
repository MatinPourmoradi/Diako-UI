import type { ComponentDoc } from "../../types.ts";
import Clickable from "./examples/clickable.tsx";
import clickableCode from "./examples/clickable.tsx?raw";
import Checkout from "./examples/checkout.tsx";
import checkoutCode from "./examples/checkout.tsx?raw";
import Vertical from "./examples/vertical.tsx";
import verticalCode from "./examples/vertical.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Horizontal, above a form",
      description:
        "current sets the statuses: earlier steps are done (check, filled connector), later ones upcoming. With onStepClick done steps become buttons back. The connector fills from inline-start. On phones only the current step’s title shows.",
      Component: Checkout,
      code: checkoutCode,
    },
    {
      title: "Vertical, with an error",
      description:
        'orientation="vertical" sits beside a form; the current step shows its description. Set status on a step to mark an error.',
      Component: Vertical,
      code: verticalCode,
    },
    {
      title: "Going back",
      description: "onStepClick turns done steps into buttons; Next and Back move the current step.",
      Component: Clickable,
      code: clickableCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Moves to done steps that can be revisited." }],
  responsive: ["Horizontal steppers keep every dot; below 640px only the current step keeps its title."],
};

export default doc;
