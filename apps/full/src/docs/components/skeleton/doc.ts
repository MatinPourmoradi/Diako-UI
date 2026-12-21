import type { ComponentDoc } from "../../types.ts";
import Toggle from "./examples/toggle.tsx";
import toggleCode from "./examples/toggle.tsx?raw";
import Shapes from "./examples/shapes.tsx";
import shapesCode from "./examples/shapes.tsx?raw";
import LoadingCard from "./examples/loading-card.tsx";
import loadingCardCode from "./examples/loading-card.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A loading card",
      description:
        "Line, title, circle and block. The shimmer band crosses toward inline-end (transform only) and stops under reduced motion.",
      Component: LoadingCard,
      code: loadingCardCode,
    },
    {
      title: "Shapes",
      description: "line, title, circle and block; size them with width and height.",
      Component: Shapes,
      code: shapesCode,
    },
    {
      title: "Loading, then content",
      description:
        "Toggle the switch: the skeleton keeps the exact layout, so nothing jumps when the content arrives.",
      Component: Toggle,
      code: toggleCode,
    },
  ],
  responsive: ["Skeletons take the widths of the content they stand for, so they reflow with it."],
};

export default doc;
