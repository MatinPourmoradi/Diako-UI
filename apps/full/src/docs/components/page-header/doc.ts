import type { ComponentDoc } from "../../types.ts";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tile and plain",
      description:
        "Shown on page-bg, as in a panel. The default is a quiet tile with an optional Breadcrumb and actions at inline-end (one primary at most). `plain` drops the tile when Tabs follow directly.",
      Component: Variants,
      code: variantsCode,
    },
  ],
  responsive: [
    "Actions wrap below the title when the row runs out of room.",
    "Padding tightens on phones; the title uses fa-h1 metrics in Persian.",
  ],
};

export default doc;
