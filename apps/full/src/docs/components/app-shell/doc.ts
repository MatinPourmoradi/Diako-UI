import type { ComponentDoc } from "../../types.ts";
import Panel from "./examples/panel.tsx";
import panelCode from "./examples/panel.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sidebar, Topbar and content",
      description:
        "The frame fills the viewport and only the content column scrolls, so the Sidebar and the sticky Topbar stay put. Narrow the window below 1024px: the Sidebar moves into a Drawer behind `AppShellMenuButton`; below 640px the BottomNav appears.",
      Component: Panel,
      code: panelCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "The first stop is the skip link, which jumps to the main content." },
    { keys: "Esc", action: "Closes the navigation drawer on small screens." },
  ],
  responsive: [
    "From bp-lg the Sidebar is docked; below it, it opens as a Drawer from the same side and closes when a link is chosen.",
    "Below bp-sm a BottomNav (if given) carries the 3–5 top-level destinations.",
    "Content is capped at content-max and centred.",
  ],
};

export default doc;
