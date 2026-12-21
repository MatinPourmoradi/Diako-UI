import type { ComponentDoc } from "../../types.ts";
import MaxItems from "./examples/max-items.tsx";
import maxItemsCode from "./examples/max-items.tsx?raw";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Router from "./examples/router.tsx";
import routerCode from "./examples/router.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Short and collapsed",
      description:
        "The last item is the current page. Past `maxItems` (default 4) the middle folds behind “…”; activating it shows the full path.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Router links",
      description:
        "`renderLink` returns your router's link element; Breadcrumb merges in the label, href and styling.",
      Component: Router,
      code: routerCode,
    },
    {
      title: "With icons",
      description: "An icon before a label, usually a home icon on the first item.",
      Component: Icons,
      code: iconsCode,
    },
    {
      title: "Collapsing",
      description: "Past maxItems the middle hides behind …; press it to show everything.",
      Component: MaxItems,
      code: maxItemsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the links and the “…” button; the current page is not focusable." },
    { keys: "Enter", action: "Follows a link, or expands the collapsed path." },
  ],
  responsive: ["Items wrap onto a second line instead of overflowing; lower `maxItems` in narrow headers."],
};

export default doc;
