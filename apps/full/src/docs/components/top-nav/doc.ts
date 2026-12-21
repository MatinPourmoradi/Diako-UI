import type { ComponentDoc } from "../../types.ts";
import Centered from "./examples/centered.tsx";
import centeredCode from "./examples/centered.tsx?raw";
import Portal from "./examples/portal.tsx";
import portalCode from "./examples/portal.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Centred and start-aligned",
      description:
        "The current link is the selection pill. Narrow the window below 1024px: the links move into a Drawer behind the menu button. Pass `renderLink` to use your router.",
      Component: Portal,
      code: portalCode,
    },
    {
      title: "Centered links",
      description: "align center puts the links in the middle, with the brand and actions at the edges.",
      Component: Centered,
      code: centeredCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the links in reading order, then the tools at inline-end." },
    { keys: "Enter", action: "Follows a link, or opens the menu drawer on small screens." },
  ],
  responsive: [
    "72px tall. From bp-lg the links sit in the bar; below it they move into a start Drawer.",
    "Seven links at most; beyond that, or with nesting, use a Sidebar.",
  ],
};

export default doc;
