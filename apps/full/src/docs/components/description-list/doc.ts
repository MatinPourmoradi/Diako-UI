import type { ComponentDoc } from "../../types.ts";
import LtrValues from "./examples/ltr-values.tsx";
import ltrValuesCode from "./examples/ltr-values.tsx?raw";
import Session from "./examples/session.tsx";
import sessionCode from "./examples/session.tsx?raw";
import Stack from "./examples/stack.tsx";
import stackCode from "./examples/stack.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Record details",
      description:
        "Labels at inline-start, values beside them. Values can hold Badges, CopyButtons or an InlineEdit; mark machine values ltr.",
      Component: Session,
      code: sessionCode,
    },
    {
      title: "Stacked",
      description: 'layout="stack" puts each label above its value, for narrow Drawers.',
      Component: Stack,
      code: stackCode,
    },
    {
      title: "Machine values",
      description: "ltr keeps IDs, emails and IPs LTR in an RTL panel; switch the stage to RTL.",
      Component: LtrValues,
      code: ltrValuesCode,
    },
  ],
  responsive: ['The columns layout stacks under 640px, like layout="stack".'],
};

export default doc;
