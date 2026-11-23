import type { ComponentDoc } from "../../types.ts";
import Dashboard from "./examples/dashboard.tsx";
import dashboardCode from "./examples/dashboard.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A dashboard",
      description:
        "12 columns, rows of 132px, dense packing. Resize the window: below lg every tile spans 6, below sm 12.",
      Component: Dashboard,
      code: dashboardCode,
    },
  ],
  responsive: [
    "lg and up: colSpan as given. Below lg: every item spans 6 of 12. Below sm: one column.",
    "rowSpan applies from sm up; on phones tiles are as tall as their content (min 132px).",
    "DOM order is the reading order on small screens, so put the most important tile first.",
  ],
};

export default doc;
