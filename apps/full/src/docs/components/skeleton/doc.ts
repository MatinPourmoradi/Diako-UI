import type { ComponentDoc } from "../../types.ts";
import LoadingCard from "./examples/loading-card.tsx";
import loadingCardCode from "./examples/loading-card.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/skeleton.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (shimmer animation)",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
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
