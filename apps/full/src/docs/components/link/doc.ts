import type { ComponentDoc } from "../../types.ts";
import External from "./examples/external.tsx";
import externalCode from "./examples/external.tsx?raw";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Router from "./examples/router.tsx";
import routerCode from "./examples/router.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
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
    {
      title: "External links",
      description: "external opens a new tab, adds the arrow and tells screen readers it leaves the site.",
      Component: External,
      code: externalCode,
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
