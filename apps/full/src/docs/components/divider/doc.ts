import type { ComponentDoc } from "../../types.ts";
import Labelled from "./examples/labelled.tsx";
import labelledCode from "./examples/labelled.tsx?raw";
import Plain from "./examples/plain.tsx";
import plainCode from "./examples/plain.tsx?raw";
import Vertical from "./examples/vertical.tsx";
import verticalCode from "./examples/vertical.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/divider.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Plain",
      description: "A semantic separator between groups.",
      Component: Plain,
      code: plainCode,
    },
    {
      title: "Labelled",
      description: "The “or” between sign-in options. Decorative.",
      Component: Labelled,
      code: labelledCode,
    },
    {
      title: "Vertical",
      description: "Between toolbar groups. 20px tall, centred on the row.",
      Component: Vertical,
      code: verticalCode,
    },
  ],
  responsive: [
    "Horizontal dividers fill their container's width.",
    "When a toolbar wraps on a phone, drop vertical dividers (hidden sm:inline-block) rather than leaving one at a line end.",
  ],
};

export default doc;
