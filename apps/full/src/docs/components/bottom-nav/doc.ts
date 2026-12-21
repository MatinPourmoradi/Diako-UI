import type { ComponentDoc } from "../../types.ts";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import TabsExample from "./examples/tabs.tsx";
import tabsCode from "./examples/tabs.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Five destinations",
      description:
        "The current tab gets the ink pill behind its icon; `dot` marks unread. Pass `renderLink` to use your router. Inside an AppShell, pass it as `bottomNav`.",
      Component: TabsExample,
      code: tabsCode,
    },
    {
      title: "Switching tabs",
      description: "Tap a tab: the active pill slides over. dot flags new activity.",
      Component: Live,
      code: liveCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the destinations in reading order." },
    { keys: "Enter", action: "Follows the focused link." },
  ],
  responsive: [
    "AppShell shows it only below bp-sm (640px); the Sidebar drawer still carries every other page.",
    "64px tall plus the device's bottom safe area. Each item is at least 44px tall.",
  ],
};

export default doc;
