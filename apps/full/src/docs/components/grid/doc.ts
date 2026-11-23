import type { ComponentDoc } from "../../types.ts";
import Auto from "./examples/auto.tsx";
import autoCode from "./examples/auto.tsx?raw";
import Dashboard from "./examples/dashboard.tsx";
import dashboardCode from "./examples/dashboard.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Fixed spans",
      description:
        "A KPI row of 4 × span 3, then a chart beside a list (8 + 4). Resize the window: below 768px every item takes the full row.",
      Component: Dashboard,
      code: dashboardCode,
    },
    {
      title: "Auto-fill",
      description: '`columns="auto"` fits as many equal columns of at least 240px as the row allows.',
      Component: Auto,
      code: autoCode,
    },
  ],
  responsive: [
    "Spans apply from 768px (bp-md) up; below it every GridItem spans all 12 columns, in DOM order.",
    "Auto-fill reflows on its own, down to one column on phones.",
  ],
};

export default doc;
