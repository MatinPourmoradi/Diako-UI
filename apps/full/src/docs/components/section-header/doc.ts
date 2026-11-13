import type { ComponentDoc } from "../../types.ts";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Description, count and actions",
      description:
        "The title is an h2. A count rides beside it; at most two actions sit at inline-end, the rest go into a DropdownMenu.",
      Component: Variants,
      code: variantsCode,
    },
  ],
  responsive: ["Actions wrap below the title on narrow widths."],
};

export default doc;
