import type { ComponentDoc } from "../../types.ts";
import Parts from "./examples/parts.tsx";
import partsCode from "./examples/parts.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Addon, Select and Button",
      description:
        "Parts share their borders and only the outer corners are rounded. Addon text joins the field's aria-describedby.",
      Component: Parts,
      code: partsCode,
    },
  ],
  responsive: [
    "The field part grows; addons, Selects and Buttons keep their width. Keep addons short on phones.",
    "Max three parts: past that, split the group into separate fields.",
  ],
};

export default doc;
