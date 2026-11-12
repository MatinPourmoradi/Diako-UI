import type { ComponentDoc } from "../../types.ts";
import Dots from "./examples/dots.tsx";
import dotsCode from "./examples/dots.tsx?raw";
import Ring from "./examples/ring.tsx";
import ringCode from "./examples/ring.tsx?raw";
import WithLabel from "./examples/with-label.tsx";
import withLabelCode from "./examples/with-label.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/spinner.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (spin-ring and typing-dot animations)",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Ring",
      description: "16px inside controls, 32px over a region. Inherits the text colour, or brand.",
      Component: Ring,
      code: ringCode,
    },
    { title: "With a label", Component: WithLabel, code: withLabelCode },
    {
      title: "Dots",
      description: "For generating or streaming. Under reduced motion the dots rest.",
      Component: Dots,
      code: dotsCode,
    },
  ],
  responsive: [
    "Fixed size; it never reflows. Inside controls it takes the control's text colour.",
    "Over a region use size lg, centred (LoadingOverlay does this).",
  ],
};

export default doc;
