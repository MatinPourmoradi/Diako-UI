import type { ComponentDoc } from "../../types.ts";
import Small from "./examples/small.tsx";
import smallCode from "./examples/small.tsx?raw";
import Sessions from "./examples/sessions.tsx";
import sessionsCode from "./examples/sessions.tsx?raw";
import Folded from "./examples/folded.tsx";
import foldedCode from "./examples/folded.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sessions by device",
      description:
        "The total sits in the centre; the list beside the ring carries every value and share, so the ring is never the only source. Hover a part or a row to fade the others and read that part in the centre.",
      Component: Sessions,
      code: sessionsCode,
    },
    {
      title: "More than five parts, small ring",
      description:
        "Past maxParts the smallest parts fold into a muted “Other”. The small size suits stat cards. For many parts, use RankList instead.",
      Component: Folded,
      code: foldedCode,
    },
    {
      title: "Small size",
      description: "The small size fits beside text in a card or a table row.",
      Component: Small,
      code: smallCode,
    },
  ],
  responsive: ["The list moves under the ring when there is no room beside it."],
};

export default doc;
