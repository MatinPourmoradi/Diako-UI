import type { ComponentDoc } from "../../types.ts";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/empty-state.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (rise-in-md animation)",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "First use and no results",
      description:
        "The icon sits in a double ring; the message says what will appear and how. It rises in gently.",
      Component: States,
      code: statesCode,
    },
  ],
  responsive: ["Centred at every width; the text keeps to 44 characters a line."],
};

export default doc;
