import type { ComponentDoc } from "../../types.ts";
import Members from "./examples/list.tsx";
import membersCode from "./examples/list.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "In tables and headers",
      description:
        "size sm for table cells, md for headers. The avatar is decorative; metaLtr keeps emails in LTR order inside a Persian panel. The meta truncates before the name.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "In a member list",
      description: "With presence, email kept LTR, and a role at the end.",
      Component: Members,
      code: membersCode,
    },
  ],
  responsive: ["Shrinks inside narrow cells: the meta truncates first, then the name."],
};

export default doc;
