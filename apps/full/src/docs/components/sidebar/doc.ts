import type { ComponentDoc } from "../../types.ts";
import Panel from "./examples/panel.tsx";
import panelCode from "./examples/panel.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sections, a group and the rail",
      description:
        "The current page is an ink pill; inside a group the current sub-page gets the lighter fill, so one pill marks the section. Use the toggle beside the brand: collapsed, labels move into tooltips, and choosing a group opens the sidebar again.",
      Component: Panel,
      code: panelCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the toggle, every link and group, then the user card." },
    { keys: "Enter / Space", action: "Follows a link, or opens and closes a group." },
  ],
  responsive: [
    "264px wide, or a 72px rail when collapsed; the width animates.",
    "Below bp-lg, AppShell moves the Sidebar into a Drawer, so it never squeezes the content on phones.",
  ],
};

export default doc;
