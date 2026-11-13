import type { ComponentDoc } from "../../types.ts";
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
  ],
  responsive: ["Skeletons take the widths of the content they stand for, so they reflow with it."],
};

export default doc;
