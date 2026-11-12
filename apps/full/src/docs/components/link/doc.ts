import type { ComponentDoc } from "../../types.ts";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Router from "./examples/router.tsx";
import routerCode from "./examples/router.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/link.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Variants",
      description: "Inline links inside a sentence stay underlined, so colour is never the only cue.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Trailing and external icons",
      description: "The arrow mirrors in RTL and nudges on hover; the external icon never mirrors.",
      Component: Icons,
      code: iconsCode,
    },
    {
      title: "Router link and disabled",
      description:
        "render puts Link on your router's link. aria-disabled greys it out and blocks the pointer.",
      Component: Router,
      code: routerCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the link." },
    { keys: "Enter", action: "Follows the link." },
  ],
  responsive: [
    "Inline links wrap with the text; standalone and quiet links stay on one line with their icon.",
    "On touch screens give standalone links room (a row of their own or gap-3) so the target is easy to hit.",
  ],
};

export default doc;
