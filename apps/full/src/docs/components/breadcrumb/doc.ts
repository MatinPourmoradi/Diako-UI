import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Router from "./examples/router.tsx";
import routerCode from "./examples/router.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/breadcrumb.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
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
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the links and the “…” button; the current page is not focusable." },
    { keys: "Enter", action: "Follows a link, or expands the collapsed path." },
  ],
  responsive: ["Items wrap onto a second line instead of overflowing; lower `maxItems` in narrow headers."],
};

export default doc;
