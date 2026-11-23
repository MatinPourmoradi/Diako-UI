import type { ComponentDoc } from "../../types.ts";
import WithBreadcrumb from "./examples/breadcrumb.tsx";
import breadcrumbCode from "./examples/breadcrumb.tsx?raw";
import Panel from "./examples/panel.tsx";
import panelCode from "./examples/panel.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Search, switcher and account",
      description:
        "Shown on page-bg, as in a panel. The sidebar toggle and search sit at inline-start; ContextSwitcher, icon buttons and the avatar at inline-end. Soft fields on the bar turn bg-raised, and the unread dot is part of the button's label. Narrow the window: search becomes an icon and the switcher hides.",
      Component: Panel,
      code: panelCode,
    },
    {
      title: "Breadcrumb instead of search",
      Component: WithBreadcrumb,
      code: breadcrumbCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the controls in reading order." },
    { keys: "Enter / Space", action: "Opens the switcher or account menu from its trigger." },
  ],
  responsive: [
    "64px tall at every width. The start slot shrinks first; long breadcrumbs and labels truncate.",
    "Keep the end slot to five controls; hide the less used ones below sm, as in the first example.",
  ],
};

export default doc;
