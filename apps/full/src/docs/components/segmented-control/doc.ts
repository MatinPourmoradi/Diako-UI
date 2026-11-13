import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/segmented-control.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Track and plain",
      description:
        "The default sits in a sunken track; `plain` drops it under a chart. Options are typed, so `onChange` receives the option's value type.",
      Component: Basics,
      code: basicsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the selected option." },
    { keys: "Arrow keys", action: "Select the previous or next option, following the reading direction." },
  ],
  responsive: [
    "Fits its content and never stretches; at most five short options keep it inside a phone's width.",
  ],
};

export default doc;
