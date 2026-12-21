import type { ComponentDoc } from "../../types.ts";
import Siblings from "./examples/siblings.tsx";
import siblingsCode from "./examples/siblings.tsx?raw";
import WithData from "./examples/with-data.tsx";
import withDataCode from "./examples/with-data.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Full and compact",
      description:
        "Pages are 1-based. Full shows the first and last page, the current one with `siblingCount` neighbours, and gaps; compact shows “6 of 16”. Both share state here, and digits follow the locale.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "With a list",
      description:
        "The page drives the rows. Arrows and page numbers both work; the list slides to the new page.",
      Component: WithData,
      code: withDataCode,
    },
    {
      title: "Sibling count",
      description: "How many pages show on each side of the current one before the ellipsis.",
      Component: Siblings,
      code: siblingsCode,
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
