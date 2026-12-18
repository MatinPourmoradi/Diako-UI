import type { ComponentDoc } from "../../types.ts";
import Customer from "./examples/customer.tsx";
import customerCode from "./examples/customer.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Person page with Tabs",
      description:
        "The name is the page h1. Meta items carry an icon each; mark emails ltr. At most two actions plus a “more” menu; Tabs go right under it as children.",
      Component: Customer,
      code: customerCode,
    },
  ],
  responsive: ["Below 768px the avatar, text and actions stack into a column; meta items wrap."],
};

export default doc;
