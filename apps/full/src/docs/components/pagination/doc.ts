import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/pagination.tsx",
      "packages/ui/src/lib/format.ts",
      "packages/ui/src/lib/halo-provider.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Full and compact",
      description:
        "Pages are 1-based. Full shows the first and last page, the current one with `siblingCount` neighbours, and gaps; compact shows “6 of 16”. Both share state here, and digits follow the locale.",
      Component: Basics,
      code: basicsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through previous, each page and next." },
    { keys: "Enter / Space", action: "Goes to that page." },
  ],
  responsive: [
    'Full pagination is at most nine items wide with the default `siblingCount`; switch to `variant="compact"` on phones.',
  ],
};

export default doc;
