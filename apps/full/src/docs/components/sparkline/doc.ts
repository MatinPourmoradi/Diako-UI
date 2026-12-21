import type { ComponentDoc } from "../../types.ts";
import TonesSizes from "./examples/tones-sizes.tsx";
import tonesSizesCode from "./examples/tones-sizes.tsx?raw";
import InCards from "./examples/in-cards.tsx";
import inCardsCode from "./examples/in-cards.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Beside a number",
      description:
        "A trend at a glance, always next to the number it describes (then it is decorative). Tone carries meaning: positive, negative, or muted for context. It draws in once when first seen; time runs left to right in RTL too.",
      Component: InCards,
      code: inCardsCode,
    },
    {
      title: "Tones and sizes",
      description: "series, positive, negative and muted, in md and lg.",
      Component: TonesSizes,
      code: tonesSizesCode,
    },
  ],
  responsive: ["Fixed size (96×28 or 160×40); it never stretches with its container."],
};

export default doc;
