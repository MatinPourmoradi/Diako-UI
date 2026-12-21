import type { ComponentDoc } from "../../types.ts";
import Preview from "./examples/preview.tsx";
import previewCode from "./examples/preview.tsx?raw";
import Series from "./examples/series.tsx";
import seriesCode from "./examples/series.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Series colour",
      description:
        "Options are colour tokens with a colour name each. Mark light colours (accent) with light so the check turns dark.",
      Component: Series,
      code: seriesCode,
    },
    {
      title: "Live preview",
      description: "The chosen token colours a sample right away.",
      Component: Preview,
      code: previewCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the chosen swatch; the group is one tab stop." },
    {
      keys: "Arrow keys",
      action: "Move and choose, as native radios do; order follows the reading direction.",
    },
  ],
  responsive: ["32px discs with an 8px gap wrap onto more rows in narrow containers."],
};

export default doc;
