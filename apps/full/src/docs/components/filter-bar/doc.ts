import type { ComponentDoc } from "../../types.ts";
import AddRemove from "./examples/add-remove.tsx";
import addRemoveCode from "./examples/add-remove.tsx?raw";
import Orders from "./examples/orders.tsx";
import ordersCode from "./examples/orders.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Filters above a list",
      description:
        "Applied filters read “Field: value”, each with a remove button that names it. The dashed chip opens a menu of fields (or calls onAdd for your own picker). “Clear all” appears from two filters; sort and view controls sit at inline-end.",
      Component: Orders,
      code: ordersCode,
    },
    {
      title: "Adding and clearing",
      description: "The dashed chip offers fields; each adds a filter. Clear all appears from two filters.",
      Component: AddRemove,
      code: addRemoveCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through chips, remove buttons, Add filter and the end controls." },
    { keys: "Enter / Space", action: "Removes a filter from its × button, or opens the field menu." },
  ],
  responsive: ["Chips wrap onto more rows; the end controls move to their own row when space runs out."],
};

export default doc;
