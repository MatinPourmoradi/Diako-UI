import type { ComponentDoc } from "../../types.ts";
import TopPages from "./examples/top-pages.tsx";
import topPagesCode from "./examples/top-pages.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Top pages",
      description:
        "Sorted descending, one unit for every value. The tinted bars grow from inline-start the first time the list is seen, staggered; neutral uses the sunken tint.",
      Component: TopPages,
      code: topPagesCode,
    },
  ],
  responsive: ["Labels truncate; values never wrap. Keep it to 5–8 rows and link to the rest."],
};

export default doc;
