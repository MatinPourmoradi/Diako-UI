import type { ComponentDoc } from "../../types.ts";
import OnATile from "./examples/on-a-tile.tsx";
import onATileCode from "./examples/on-a-tile.tsx?raw";
import Overview from "./examples/overview.tsx";
import overviewCode from "./examples/overview.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/icon-button.tsx",
      "packages/ui/src/components/ui/button.tsx",
      "packages/ui/src/components/ui/spinner.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (the ping-thrice animation)",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Toolbar",
      description: "Soft icon buttons in a toolbar; the bell carries an unread dot that pings three times.",
      Component: Overview,
      code: overviewCode,
    },
    { title: "Variants", description: "Every Button variant.", Component: Variants, code: variantsCode },
    { title: "Sizes", description: "32, 40 and 48px circles.", Component: Sizes, code: sizesCode },
    {
      title: "On a tile",
      description:
        "Ghost inside tiles, rows and cards. Re-point --icon-button-dot-halo to the ground colour.",
      Component: OnATile,
      code: onATileCode,
    },
    {
      title: "Loading and disabled",
      description: "Click Refresh: the spinner covers the icon and the button keeps focus.",
      Component: States,
      code: statesCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the button and shows the focus ring." },
    { keys: "Enter / Space", action: "Activates the button." },
  ],
  responsive: [
    "The button is always a circle of its size; nothing reflows.",
    "md (40px) is the minimum for touch; use lg (48px) in mobile toolbars and the BottomNav area.",
    "Keep toolbars to a few icon buttons on phones and move the rest into a DropdownMenu.",
  ],
};

export default doc;
